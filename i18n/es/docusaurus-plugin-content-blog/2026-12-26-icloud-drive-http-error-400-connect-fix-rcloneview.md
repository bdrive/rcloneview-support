---
slug: icloud-drive-http-error-400-connect-fix-rcloneview
title: "iCloud Drive \"HTTP error 400\" al conectar rclone — qué probar"
authors:
  - kai
description: "iCloud Drive \"HTTP error 400\" o \"Invalid Session Token\" en rclone y RcloneView: comprueba la versión de rclone, vuelve a iniciar sesión y mira qué funciona según los usuarios."
keywords:
  - 'iCloud Drive "HTTP error 400" al conectar rclone'
  - 'rclone iCloud Invalid Session Token'
  - 'rclone iclouddrive 400 Bad Request'
  - 'error rclone config reconnect icloud'
  - 'rclone authSRPInit HTTP error 400'
  - 'iCloud Drive rclone Mac'
  - 'solución alternativa user-agent rclone iCloud'
  - 'rclone iCloud no pide 2FA'
  - 'configurar iCloud Drive en RcloneView'
tags:
  - RcloneView
  - troubleshooting
  - rclone
  - macos
  - cli
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# iCloud Drive "HTTP error 400" al conectar rclone — qué probar

:::tip[Respuesta rápida]

- Si el mensaje dice `Invalid Session Token`, comprueba tu versión de rclone. rclone reemplazó su inicio de sesión de iCloud en v1.74.0, y los informes sobre este mensaje proceden de versiones anteriores. Actualiza y luego vuelve a crear el remoto.
- Si tienes v1.74 o posterior y sigues recibiendo un 400, inténtalo de nuevo con un remoto limpio. No hay una solución confirmada para ese caso, así que también incluimos una vía en un Mac que evita el inicio de sesión.
- Hasta cinco pasos en la pestaña Terminal de RcloneView, con tu iPhone u otro dispositivo de confianza cerca. Todos los pasos son gratis.

:::

Escribiste tu Apple ID y tu contraseña en `rclone config` en tu Mac y, en lugar de pedir un código 2FA, rclone se detuvo con `HTTP error 400 (400 Bad Request)`. O el remoto funcionó durante un mes y ahora se niega a reconectar. Puede que tu contraseña esté bien: algunas personas con este error aún podían iniciar sesión en iCloud.com.

<!-- truncate -->

:::caution[iCloud Drive es un backend experimental de rclone]
rclone lo clasifica en Tier 4, "Experimental" ([niveles de soporte de rclone](https://rclone.org/tiers/), a diciembre de 2026). Puede fallar o cambiar cada vez que Apple modifique su inicio de sesión. Las soluciones siguientes son las que documenta el registro de cambios y las que cuentan los usuarios, no garantías.
:::

## Qué significa "HTTP error 400"

El servidor de inicio de sesión de Apple rechazó la solicitud de rclone antes de que se completara el acceso. Por eso a menudo no aparece la petición de 2FA. Ocurre al crear el remoto con `rclone config` o al ejecutar `rclone config reconnect` después de que terminara la sesión anterior. Circulan dos versiones del mensaje:

```
HTTP error 400 (400 Bad Request) returned body: "{\"success\":false,\"error\":\"Invalid Session Token\"}"
```

Esta llena un [hilo de 60 mensajes en el foro de rclone](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019), de julio de 2025 a febrero de 2026, en macOS, Linux y Windows. Los números de versión publicados allí van de v1.70 a v1.72.

```
authSRPInit: HTTP error 400
"serviceErrors": [{"code": "-900007"}]
```

Esta, abreviada aquí, procede del código de inicio de sesión más reciente. Un usuario [la notificó en diciembre de 2026](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580) con rclone v1.76.0 en un Mac con chip de Apple.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| rclone es anterior a v1.74.0 y usa el inicio de sesión antiguo | El mensaje dice `Invalid Session Token`; `rclone version` muestra v1.73 o inferior | Actualiza rclone (Pasos 1 y 2) |
| La sesión guardada ha terminado | El remoto tiene alrededor de un mes; el token de confianza dura 30 días | Reconecta (Paso 3) |
| Quedan datos de inicio de sesión antiguos en el remoto | Al reconectar aparece el mismo error | Vuelve a crear el remoto (Paso 4) |
| Apple rechaza la primera solicitud del nuevo inicio de sesión | `authSRPInit` y `-900007` en v1.74 o posterior | Espera y reinténtalo, o evita el inicio de sesión (Pasos 4 y 5) |
| Contraseña específica de aplicación | Generaste la contraseña para una sola aplicación en la página de la cuenta de Apple | Usa la contraseña normal de tu Apple ID. La [documentación de rclone](https://rclone.org/iclouddrive/) indica que las específicas de aplicación no se aceptan |

## Soluciónalo paso a paso

### Paso 1 — Comprueba qué rclone se está ejecutando

1. Mira el pie de la ventana de RcloneView. Muestra el rclone conectado, por ejemplo `rclone v1.76.0`.
2. Haz clic en la pestaña **Terminal** de la parte inferior y ejecuta:

```
rclone version
```

Ahora deberías ver v1.74.0 o superior en ambos sitios. iCloud Drive existe desde v1.69, pero el [registro de cambios de rclone](https://rclone.org/changelog/) recoge "Replace plaintext signin with SRP authentication" en v1.74.0 (mayo de 2026). Las versiones posteriores corrigieron más cosas: la aprobación con Advanced Data Protection en v1.74.3 y los códigos 2FA válidos que fallaban con un 409 en v1.75.0.

Si los números no coinciden, o recibiste el 400 en otra aplicación de terminal, el Mac tiene un segundo rclone, posiblemente más antiguo.

### Paso 2 — Actualiza rclone si es antiguo

1. Actualiza el propio RcloneView: pestaña **Help** → **Check for Updates**. Las versiones actuales incluyen rclone v1.76.0.
2. Para actualizar solo rclone, abre **Settings** → **Rclone Connections**, haz clic en **Self Update** en la conexión integrada y luego en **Install Stable**. La [guía de conexiones](https://rcloneview.com/support/howto/rcloneview-basic/connection-manager) muestra la pantalla. En Linux no se puede reemplazar así el rclone incluido, de modo que descarga un paquete nuevo de RcloneView.
3. Ejecuta `rclone version` de nuevo.

Ahora deberías ver el número nuevo. Si ya tenías v1.74 o posterior, continúa con el Paso 3.

### Paso 3 — Vía A: reconecta un remoto existente

¿Creas el remoto por primera vez? Ve al Paso 4.

1. En tu iPhone, abre Ajustes > Cuenta de Apple > iCloud y activa **Access iCloud Data on the Web** (acceder a los datos de iCloud en la web). rclone lo necesita.
2. En el Terminal, ejecuta `rclone listremotes` para obtener el nombre exacto del remoto.
3. Ejecuta esto con tu nombre y dos puntos al final:

```
rclone config reconnect icloud:
```

4. Escribe el código en `config_2fa>`. ¿No tienes un dispositivo Apple a mano? Escribe `sms` para recibirlo por mensaje de texto.

Ahora deberías ver que el comando termina sin errores. Varios usuarios mencionan un segundo aviso de 2FA en el teléfono; a ellos les funcionó el primer código.

### Paso 4 — Vía B: vuelve a crear el remoto

La documentación de rclone sugiere borrar los datos de inicio de sesión antiguos, o eliminar y volver a crear el remoto, cuando queda un estado obsoleto.

1. En la pestaña **Remote**, abre **Remote Manager** y elimina el remoto de iCloud. Esto quita la conexión, no tus archivos.
2. Si empiezas desde **New Remote** → **iCloud Drive** en un Mac, RcloneView 1.7.7 te indica que uses la línea de comandos:

<img src="/support/images/en/captures/macos/new-remote-icloud-drive-mac-dark-01.png" alt="RcloneView en macOS con el cuadro de diálogo Add iCloud Drive, que indica que iclouddrive solo se puede añadir mediante la interfaz de línea de comandos y ofrece los botones Use CLI instead y Cancel" class="img-large img-center" />

3. En la pestaña **Terminal**, ejecuta `rclone config` y escribe `n`.
4. Escribe el mismo nombre que antes para que los trabajos guardados sigan coincidiendo. En `Storage>`, escribe `iclouddrive`.
5. Deja `drive` en `service>`. Escribe tu Apple ID, responde `y` para introducir tu propia contraseña y escribe la habitual.
6. Responde `n` a la configuración avanzada, escribe el código 2FA y confirma con `y`. Escribe `q` para salir de la configuración.

Ahora deberías ver el remoto en **Remote Manager**. La [guía de iCloud Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive) enumera cada pregunta.

¿Sigue apareciendo `-900007`? Déjalo un rato y ejecútalo de nuevo. Al usuario del informe de diciembre, dos intentos en el mismo Mac le fallaron en dos puntos distintos, así que un solo fallo no te dice mucho.

### Paso 5 — Vía C: evita el inicio de sesión en un Mac

Tu Mac ya tiene iCloud Drive en Finder. Si tu objetivo es llevar archivos a otra nube o a un NAS, puedes prescindir del backend de rclone:

1. En Finder, abre **iCloud Drive** y copia la carpeta que necesites a una carpeta normal, por ejemplo `~/icloud-export`. Asegúrate de que el Mac tenga espacio suficiente.
2. Espera a que Finder termine de copiar.
3. En RcloneView, abre esa carpeta local en un panel y el destino en el otro.
4. En la pestaña **Home**, haz clic en **Copy**, ejecuta un **Dry run** y luego **Run**.

Ahora deberías ver llegar los archivos en la pestaña **Transfer**. Si la carpeta local parece vacía, macOS está bloqueando el acceso: consulta [No se ven las carpetas locales en Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac).

## Soluciones alternativas que ya no ayudan

- **`--user-agent` con una cadena aleatoria.** Los usuarios lo confirmaron en septiembre de 2025. En noviembre de 2025, la persona que lo publicó escribió que Apple parece bloquearlo ahora, y las respuestas posteriores coinciden.
- **Compilar rclone desde el código fuente.** Ayudó a algunas personas y a otras no, y era para versiones anteriores al nuevo inicio de sesión.
- **Scripts que copian cookies de tu navegador.** Los usuarios contaron que funcionaban hasta febrero de 2026. Entregan tu sesión activa de iCloud a un script de terceros, así que prueba un rclone actual antes de plantearte uno.

## Confirma que está solucionado

1. En el Terminal, ejecuta `rclone lsd icloud:`. Debería listar tus carpetas de primer nivel de iCloud Drive.
2. Abre el remoto en un panel de Explorer y entra en dos o tres carpetas.
3. Ejecuta el trabajo que falló. **Job History** debería mostrar **Completed**.

Si en cambio el listado falla con `Missing PCS cookies`, el 400 está resuelto y tienes otro problema: [soluciona el error de cookies PCS](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview).

<RvCta title="Prueba el inicio de sesión de iCloud en una sola ventana" subtitle="RcloneView muestra la versión de rclone en el pie y ejecuta rclone config en su propio Terminal, así que puedes comprobar, reconectar y explorar iCloud Drive en un solo lugar." bullets={["Terminal integrado para rclone config", "Versión de rclone visible en el pie", "Avisos por correo a través de nuestro relay (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Cuenta con un inicio de sesión mensual.** El token de confianza es válido durante 30 días ([documentación de rclone](https://rclone.org/iclouddrive/), a diciembre de 2026). Apunta `rclone config reconnect icloud:` en tu calendario antes de que caduque.
- **Recibe un aviso cuando falle una ejecución.** Si copias iCloud Drive cada noche con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días), una sesión caducada detiene la copia de seguridad. Las notificaciones por correo con tu propio servidor SMTP son gratis; el RcloneView Email Relay (PLUS) no necesita servidor.

## ¿Sigue sin funcionar?

1. Abre **Settings** → **Embedded Rclone** y activa **Enable rclone Logging**.
2. Pon **Log level** en DEBUG y haz clic en **Restart Embedded Rclone**.
3. Abre de nuevo el remoto de iCloud para que se registre el error. Si falla durante la configuración, ejecuta `rclone config -vv` en el Terminal y copia las últimas líneas.
4. Haz clic en **Open log folder**. Quita del texto tu Apple ID, las cookies y los tokens, y publícalo en el [foro de RcloneView](https://forum.rcloneview.com) con tu versión de rclone.

## FAQ

**¿Apple está bloqueando mi cuenta?** Los informes no apuntan a eso. Los usuarios que lo comprobaron podían iniciar sesión en iCloud.com mientras rclone era rechazado.

**Recibo HTTP error 302 con `iCloud.com.cn`. ¿Es lo mismo?** No. Esa respuesta tiene que ver con cuentas de China continental. En octubre de 2025, un voluntario del foro confirmó que rclone no las admitía.

## Qué es gratis y qué necesita PLUS

- Pestaña Terminal, Remote Manager y actualizaciones de rclone: gratis.
- Trabajos Copy, Dry Run y Job History: gratis.
- Notificaciones por correo con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando `rclone lsd icloud:` liste tus carpetas, haz una segunda copia mientras la sesión esté reciente: [Migrar iCloud Drive a Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: iCloud Drive](https://rclone.org/iclouddrive/) · [registro de cambios de rclone](https://rclone.org/changelog/) · [foro de rclone: iCloud HTTP error 400](https://forum.rclone.org/t/icloud-connect-not-working-http-error-400/52019) · [foro de rclone: el inicio de sesión falla en v1.76.0](https://forum.rclone.org/t/icloud-drive-sign-in-fails-with-http-401-20283-on-rclone-v1-76-0/54580)

---

**Guías relacionadas:**

- [iCloud Drive (conexión mediante la CLI)](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-icloud-drive)
- [Usar el Terminal en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/using-terminal-in-rcloneview)
- [iCloud "Missing PCS cookies from the request" (HTTP 423) — solución](https://rcloneview.com/support/blog/icloud-missing-pcs-cookies-error-fix-rcloneview)
- [Migrar iCloud Drive a Google Drive](https://rcloneview.com/support/blog/migrate-icloud-drive-to-google-drive-rcloneview)

<CloudSupportGrid />
