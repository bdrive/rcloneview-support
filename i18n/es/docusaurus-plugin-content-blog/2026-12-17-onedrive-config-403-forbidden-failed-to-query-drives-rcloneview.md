---
slug: onedrive-config-403-forbidden-failed-to-query-drives-rcloneview
title: "OneDrive \"403 Forbidden\" / \"Failed to query available drives\" al añadir una cuenta — Añade el ID de unidad que falta"
authors:
  - jay
description: "Soluciona OneDrive \"403 Forbidden\" / \"Failed to query available drives\" al añadir una cuenta personal en RcloneView o rclone: añade drive_id y drive_type."
keywords:
  - 'OneDrive "403 Forbidden" / "Failed to query available drives" al añadir una cuenta'
  - rclone onedrive Failed to query available drives 403
  - rclone config onedrive 403 Forbidden cuenta personal
  - OneDrive me/drives accessDenied rclone
  - rclone onedrive drive_id drive_type personal
  - encontrar el ID de unidad de OneDrive con Graph Explorer
  - OneDrive Database Is Read Only serviceReadOnly rclone
  - error al añadir un remoto de OneDrive en RcloneView
  - actualizar el rclone integrado de RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - rclone
  - microsoft-365
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "403 Forbidden" / "Failed to query available drives" al añadir una cuenta — Añade el ID de unidad que falta

:::tip[Respuesta rápida]

- El inicio de sesión funcionó; falló el paso siguiente. rclone pide a Microsoft la lista de tus unidades, Microsoft responde 403 para algunas cuentas personales y el remoto queda sin `drive_id`.
- Solución: consulta una vez tu ID de unidad en Microsoft Graph Explorer y añade dos líneas (`drive_id`, `drive_type = personal`) al remoto. Unos 10 minutos, sin preguntas de rclone. Actualizar el rclone integrado es una segunda opción que puedes probar.
- Añadir y editar remotos, explorar y los trabajos Copy manuales son gratuitos. Programar después la copia de seguridad es Job Scheduling (PLUS).

:::

Usas OneDrive para tus archivos personales y una cuenta del trabajo para todo lo demás, y quieres ambas en una sola ventana para mover archivos entre ellas sin descargarlos. Añades el OneDrive personal, la página de inicio de sesión de Microsoft dice que todo está listo, y la configuración del remoto se detiene con `Failed to query available drives: HTTP error 403 (403 Forbidden)`. Tus archivos están bien y tu contraseña también. Se está rechazando una sola llamada a la API, y puedes sortearla.

<!-- truncate -->

## Qué significa "Failed to query available drives"

Cuando añades un remoto de OneDrive, rclone ejecuta dos fases. Primero abre el inicio de sesión OAuth de Microsoft en tu navegador y guarda el token que recibe. Después llama a Microsoft Graph para listar las unidades a las que tu cuenta puede acceder (`/me/drives`), para poder guardar el `drive_id` y el `drive_type` correctos en el remoto. El 403 viene de esa segunda llamada.

En agosto de 2026 varios usuarios del foro de rclone [informaron de este error](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) al crear un remoto de OneDrive **personal**, mientras que los remotos de OneDrive for Business seguían funcionando. Otro usuario [informó del mismo 403](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) con el cuerpo `"message":"Database Is Read Only"` y `"code":"serviceReadOnly"`, y comprobó en Graph Explorer que `/me/drives` fallaba mientras `/me/drive` (tu propia unidad) funcionaba. El mantenedor de rclone escribió que parece que Microsoft cambió algo. En ese hilo se fusionó un cambio en la configuración de OneDrive de rclone.

Un usuario del mismo hilo informó de que la configuración fallida aun así dejaba un remoto con un token válido, y de que añadir `drive_id` y `drive_type = personal` a mano lo hacía funcionar. Esa es la solución de abajo.

El mensaje completo suele ser así:

```
Failed to query available drives: HTTP error 403 (403 Forbidden) returned body: "{"error":{"code":"accessDenied","message":"Access denied", ...}}"
```

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| Microsoft rechaza la lista de unidades (`/me/drives`) de tu cuenta personal | El error aparece justo después de un inicio de sesión correcto en el navegador; la cuenta se abre bien en onedrive.com | Añade `drive_id` y `drive_type` al remoto (pasos 2–4) |
| El mismo rechazo, notificado como `Database Is Read Only` / `serviceReadOnly` | El cuerpo del 403 contiene `serviceReadOnly` | La misma solución: el ID de unidad de `/me/drive` funciona |
| La configuración se detuvo antes de guardar nada | En Remote Manager no hay ninguna tarjeta con el nombre de remoto que escribiste | Actualiza el rclone integrado y vuelve a añadir el remoto (paso 5) |
| Esperabas que tu propio ID de cliente ayudara | Introdujiste un `client_id` en **Show advanced options** y sigues obteniendo 403 | Un usuario del foro informó del mismo 403 con su propio ID de cliente. Usa en su lugar la solución del ID de unidad |

## Soluciónalo paso a paso

### Paso 1 — Añade el remoto y confirma dónde falla

1. En RcloneView, abre la pestaña **Remote**, haz clic en **+ New Remote** y elige **Microsoft OneDrive** (consulta [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)).
2. Escribe un **Remote name**, por ejemplo `Personal OneDrive`. Deja vacíos los campos avanzados.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulario Add Microsoft OneDrive con el campo del nombre del remoto, Launch CLI Terminal, Show advanced options y los botones Cancel y Add Remote" class="img-large img-center" />

3. Haz clic en **Add Remote** e inicia sesión con tu cuenta de Microsoft en el navegador.

Ahora deberías ver el mensaje 403 después de que el navegador indique que el inicio de sesión ha terminado. Si es el propio navegador el que muestra un error, esta guía no es tu solución; consulta las preguntas frecuentes.

### Paso 2 — Comprueba que el remoto se guardó

1. Abre la pestaña **Remote** y haz clic en **Remote Manager**.
2. Busca una tarjeta con el nombre que escribiste.
3. Comprobación opcional en la pestaña **Terminal** de la parte inferior de la ventana:

```
rclone listremotes
rclone config show "Personal OneDrive"
```

Ahora deberías ver el remoto con `type = onedrive` y una línea `token`, pero sin `drive_id`. Si el remoto no aparece, ve al paso 5.

### Paso 3 — Consulta tu ID de unidad en Graph Explorer

1. Abre Microsoft [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) e inicia sesión con la misma cuenta personal de Microsoft.
2. Configura la solicitud como `GET` y la URL como:

```
https://graph.microsoft.com/v1.0/me/drive
```

3. Haz clic en **Run query**. Si Graph Explorer pide permiso para leer tus archivos, acéptalo y vuelve a ejecutarla.
4. Copia el valor `id` y anota el valor `driveType` de la respuesta. A fecha de diciembre de 2026, la referencia [Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0) de Microsoft documenta `/me/drive` como la llamada que devuelve el OneDrive del usuario que ha iniciado sesión.

Ahora deberías tener algo como `"id": "a1b2c3d4e5f6a7b8"` y `"driveType": "personal"`.

### Paso 4 — Añade drive_id y drive_type al remoto

`drive_id` y `drive_type` son opciones de OneDrive de rclone ([documentación de rclone](https://rclone.org/onedrive/): `drive_type` es `personal`, `business` o `documentLibrary`). Los usuarios del foro las añadieron directamente a `rclone.conf`.

1. En **Remote Manager**, abre el menú con la descripción emergente "Back up or restore remotes" y elige **Where are my remotes saved?**. Muestra la ruta de `rclone.conf` y te permite copiarla.
2. Cierra RcloneView para que nada escriba en el archivo mientras lo editas.
3. Abre `rclone.conf` en un editor de texto (TextEdit en modo de texto sin formato, el Bloc de notas o cualquier editor de código) y busca la sección de tu remoto. Añade dos líneas debajo:

```
[Personal OneDrive]
type = onedrive
token = {...leave as it is...}
drive_id = a1b2c3d4e5f6a7b8
drive_type = personal
```

4. Guarda el archivo y vuelve a iniciar RcloneView.

Ahora deberías ver el remoto abierto en un panel del Explorer con tus carpetas de OneDrive, y la barra de ruta (breadcrumb) muestra el espacio libre de la unidad.

### Paso 5 — Vía B: actualiza el rclone integrado y vuelve a añadir el remoto

Úsala cuando no se guardó ningún remoto o cuando prefieras no editar el archivo.

1. Comprueba la versión de rclone en el pie de la ventana.
2. En la pestaña **Settings**, haz clic en **Rclone Connections** y luego en **Self Update** junto a **Embedded Rclone** (consulta [Administrar Rclone Connections en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager)). El cuadro de diálogo **Update Embedded Rclone** muestra **Latest stable version** y **Latest beta version**. Haz clic en **Install Stable \{version\}**.
3. Repite el paso 1.

Ahora la configuración termina con normalidad o vuelves a obtener el mismo 403. Un rclone más reciente puede cambiar o no el resultado para tu cuenta, así que tómalo como una opción que probar, no como una solución garantizada. Si sigues obteniendo el 403, usa los pasos 3 y 4. En Linux, RcloneView no puede actualizar el rclone incluido, solo un binario de rclone que te pertenezca.

## Confirma que está solucionado

1. Explora algunas carpetas del remoto de OneDrive, incluida una con muchos archivos.
2. Abre tu remoto del trabajo en el segundo panel. En la pestaña **Home**, haz clic en **Copy**, elige una carpeta de prueba de la cuenta del trabajo como origen y una carpeta del OneDrive personal como destino, y ejecuta **Dry run**. La vista previa lista lo que se copiaría; haz clic en **Run**.
3. Observa la pestaña **Transfer**. Cuando termine el trabajo, la columna **Completed at** muestra cuándo acabó.

<RvCta title="Arregla el remoto una vez y copia entre cuentas" subtitle="RcloneView muestra tu OneDrive personal y el del trabajo uno al lado del otro y copia entre ellos sin descargar antes a tu PC." bullets={["El mismo rclone.conf que la CLI de rclone", "Vista previa con Dry run antes de cada copia", "Ejecuciones nocturnas con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Guarda una copia del remoto que funciona.** Expórtalo con **Export remotes to a file…**, parte de Remote Import & Export (PLUS — incluido en la prueba gratuita de 14 días; esta función también tiene su propia prueba de 7 días). Activa **Leave out passwords and tokens** solo si piensas compartir el archivo. Si más adelante añades el remoto en otro PC, importa el archivo en lugar de repetir la configuración.
- **Previsualiza antes de copiar.** Dry run es gratuito; úsalo siempre que cambies el origen o el destino de un trabajo.
- **Prográmalo.** Job Scheduling (PLUS) ejecuta la copia cada día desde el paso **Scheduling** del diálogo del trabajo. Consulta [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

## ¿Sigue sin funcionar?

Recoge un registro: **Settings** > **Embedded Rclone** > activa **Enable rclone Logging**, pon **Log level** en `DEBUG`, haz clic en **Restart Embedded Rclone**, vuelve a añadir el remoto y usa **Open log folder** para encontrar el archivo. Elimina tokens e ID antes de publicarlo en el [foro de RcloneView](https://forum.rcloneview.com).

## Preguntas frecuentes

**¿También es un problema de OneDrive for Business?** Los usuarios del foro que lo probaron podían crear remotos Business mientras fallaban los personales. Las cuentas Business tienen sus propios errores; consulta la entrada sobre "Need admin approval" en las guías relacionadas.

**¿Editar rclone.conf afectará a mis archivos?** No. El archivo solo guarda la conexión. El contenido de tu OneDrive no se toca.

**El navegador muestra un error y nunca dice que el inicio de sesión ha terminado.** Entonces falló el paso del token, no la consulta de unidades. Revisa la cuenta y luego la [guía de invalid_grant](https://rcloneview.com/support/blog/onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview).

## Qué es gratis y qué necesita PLUS

- New Remote, Remote Manager, **Where are my remotes saved?** y el Terminal: gratis.
- Trabajos Copy y Sync ejecutados a mano, Dry run, Job History: gratis.
- Job Scheduling: PLUS.
- Remote Import & Export: PLUS (prueba de 7 días con FREE).
- Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con ambas cuentas conectadas, mueve tus archivos entre ellas: [¿Dejas tu trabajo? Copia tus archivos de OneDrive del trabajo a tu OneDrive personal](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview) explica el trabajo paso a paso.

**[Descarga RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Foro de rclone: OneDrive config 403 Forbidden](https://forum.rclone.org/t/onedrive-config-403-forbidden/54161) · [Foro de rclone: OneDrive wizard fails to fetch me/drives](https://forum.rclone.org/t/onedrive-wizard-fails-to-fetch-me-drives-for-some-accounts/54170) · [Documentación de OneDrive de rclone](https://rclone.org/onedrive/) · [Microsoft Graph: Get Drive](https://learn.microsoft.com/en-us/graph/api/drive-get?view=graph-rest-1.0)

---

**Guías relacionadas:**

- [Añadir y administrar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [¿Dejas tu trabajo? Copia tus archivos de OneDrive del trabajo a tu OneDrive personal](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- ["Need admin approval" al conectar OneDrive for Business — Soluciónalo con consentimiento de administrador o tu propia app](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Lleva tus remotos de rclone a un PC nuevo: importar / exportar remotos](https://rcloneview.com/support/blog/move-rclone-remotes-to-a-new-pc-import-export-rcloneview)

<CloudSupportGrid />
