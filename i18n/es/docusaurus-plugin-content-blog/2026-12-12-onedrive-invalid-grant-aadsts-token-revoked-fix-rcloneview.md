---
slug: onedrive-invalid-grant-aadsts-token-revoked-fix-rcloneview
title: "OneDrive \"invalid_grant\" (AADSTS50173 / token revocado) — vuelve a conectar y evita que se repita"
authors:
  - alex
description: "Soluciona OneDrive \"invalid_grant\" AADSTS50173 en rclone y RcloneView: por qué Microsoft revoca el token, cómo volver a iniciar sesión en el remoto y cómo evitar que se repita."
keywords:
  - 'OneDrive "invalid_grant" (AADSTS50173 / token revocado) - vuelve a conectar y evita que se repita'
  - AADSTS50173 rclone OneDrive
  - 'rclone OneDrive "invalid_grant: maybe token expired"'
  - OneDrive the provided grant has expired due to it being revoked
  - rclone config reconnect OneDrive
  - OneDrive token de actualización revocado tras cambiar contraseña rclone
  - OneDrive token caduca a los 90 días rclone
  - OneDrive for Business el token se revoca una y otra vez
  - volver a conectar remoto de OneDrive en RcloneView
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - rclone
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# OneDrive "invalid_grant" (AADSTS50173 / token revocado) — vuelve a conectar y evita que se repita

:::tip[Respuesta rápida]

- Microsoft ha revocado el token de actualización del remoto, casi siempre porque cambiaste tu contraseña o un administrador revocó tus sesiones. Vuelve a iniciar sesión en el remoto de OneDrive; rclone no puede renovar por sí mismo un token revocado.
- Cuatro pasos: confirmar el error, encontrar la causa, volver a iniciar sesión desde **Edit Remote** y ejecutar el trabajo de nuevo. Sin terminal.
- Volver a iniciar sesión, Job History y las alertas por correo con tu propio servidor SMTP son gratis. Las ejecuciones programadas (PLUS) y RcloneView Email Relay (PLUS) están en la prueba gratuita de 14 días.

:::

Tu copia de seguridad nocturna de OneDrive for Business funcionó durante meses. Hasta que una mañana el trabajo ha fallado, el remoto no se abre y el registro dice `invalid_grant` con `AADSTS50173`. Lo arreglas y dos semanas después vuelve a pasar. Esto es lo que Microsoft te está diciendo y cómo hacer que la solución dure.

<!-- truncate -->

## Qué significa «invalid_grant» (AADSTS50173)

rclone inicia sesión en OneDrive con OAuth. Microsoft emite un token de acceso de corta duración y un token de actualización de mayor duración, y rclone cambia el token de actualización por nuevos tokens de acceso en segundo plano. `invalid_grant` es la respuesta de Microsoft cuando ese token de actualización deja de aceptarse. El mensaje completo dice:

```
AADSTS50173: The provided grant has expired due to it being revoked, a fresh auth token is needed. The user might have changed or reset their password.
```

La referencia de errores de Microsoft recoge este texto para AADSTS50173 ([Microsoft Entra error codes](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes), a diciembre de 2026). Su página sobre tokens de actualización explica cuándo se revocan: un cambio de contraseña del usuario, un restablecimiento de contraseña de autoservicio, un restablecimiento hecho por un administrador, o que un administrador o el usuario revoque todos los tokens de actualización ([Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens), a diciembre de 2026). rclone no puede evitarlo: el remoto tiene que volver a iniciar sesión en un navegador.

En RcloneView lo ves como un trabajo con el estado **Errored** en Job History, el mensaje de Microsoft en la pestaña **Log** y un remoto que ya no muestra sus carpetas en el Explorer. En la salida del propio rclone suele aparecer como `couldn't fetch token: invalid_grant: maybe token expired? - try refreshing with "rclone config reconnect remote:"`.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| Cambiaste o restableciste tu contraseña de Microsoft | Los fallos empezaron justo después del cambio; el mensaje menciona «changed or reset their password» | Vuelve a iniciar sesión (paso 3) tras cada cambio de contraseña |
| Un administrador revocó tus sesiones o restableció tu contraseña | Pregunta a TI; en el Centro de administración de Microsoft Entra es **Revoke sessions** en tu usuario | Vuelve a iniciar sesión (paso 3); pregunta a TI si fue algo puntual |
| El remoto no se usó durante 90 días | Job History no muestra ninguna ejecución correcta en unos tres meses | Vuelve a iniciar sesión (paso 3); usa el remoto al menos una vez al mes |
| Tu organización empezó a exigir MFA | El mensaje dice `AADSTS50076` y menciona la autenticación multifactor | Vuelve a iniciar sesión (paso 3) y completa la MFA en el navegador |
| Tu propio registro de aplicación no tiene `offline_access` | Configuraste **client_id**; el remoto falla una hora después de cada inicio de sesión | Añade `offline_access` a los permisos de API de la aplicación y vuelve a iniciar sesión |

La regla de los 90 días viene de la [documentación de OneDrive de rclone](https://rclone.org/onedrive/) («If you don't use rclone for 90 days the refresh token will expire»), que también describe el caso de MFA `AADSTS50076`. La lista de permisos para tu propia aplicación, incluido `offline_access`, está en la misma página. Microsoft explica por qué importa: una aplicación debe solicitar el ámbito `offline_access` para recibir tokens de actualización, y un token de acceso por sí solo es válido durante una hora aproximadamente ([Scopes and permissions in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc), a diciembre de 2026). En el foro de rclone, un usuario de OneDrive universitario veía su token revocado casi a diario; el autor de rclone señaló el texto de AADSTS50173 y sugirió preguntar a la universidad por su política de tokens ([hilo del foro](https://forum.rclone.org/t/onedrive-token-keeps-getting-revoked/15479)). Otro usuario informó del patrón de fallo a la hora con una aplicación registrada por él mismo ([hilo del foro](https://forum.rclone.org/t/onedrive-token-expires-in-an-hour-and-cannot-sync/52582)).

## Soluciónalo paso a paso

### Paso 1 — Confirma que es el token y no la red

1. En **Job Manager**, haz clic en el icono **History** junto al trabajo fallido ([Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)).
2. Comprueba que la ejecución muestra **Errored**.
3. Abre la pestaña **Log** de la parte inferior y busca `invalid_grant` y un código `AADSTS`.

Ahora deberías conocer el código: `AADSTS50173` (revocado) o `AADSTS50076` (MFA). Ambos se resuelven volviendo a iniciar sesión. Si en cambio ves un tiempo de espera agotado o un error de DNS, es un problema de red, no este.

### Paso 2 — Encuentra la causa antes de arreglarlo

1. Haz memoria: ¿cambiaste tu contraseña de Microsoft, o la restableció TI, poco antes del primer fallo?
2. Si configuraste tu propio **client_id**, comprueba si los fallos empiezan una hora después de cada inicio de sesión. Si es así, abre el registro de tu aplicación en Microsoft Entra, ve a **API permissions** y añade `offline_access` (Microsoft Graph, delegado).
3. Si no se aplica ninguna de las dos y sigue ocurriendo, pregunta a TI si alguna directiva revoca las sesiones de tu cuenta.

Ahora deberías saber si basta con volver a iniciar sesión o si primero hay que cambiar algo en el registro de la aplicación o lo tiene que hacer TI.

### Paso 3 — Vuelve a iniciar sesión en el remoto

1. En la pestaña **Remote**, haz clic en **Remote Manager** y luego en **Edit** en la tarjeta del remoto de OneDrive. También puedes hacer clic en el **gear icon** de un panel del Explorer que muestre el remoto ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)).
2. Si usas tu propia aplicación, haz clic en **Show advanced options** y comprueba que **client_id** y **client_secret** siguen teniendo tus valores.
3. Haz clic en **Save**. Tu navegador abre la página de inicio de sesión de Microsoft.
4. Inicia sesión con la cuenta propietaria de este OneDrive, con tu nueva contraseña, y completa la MFA si se te pide.
5. Cuando el navegador muestre la página de éxito de rclone, cierra la pestaña y vuelve a RcloneView.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Cuadro de diálogo Add Microsoft OneDrive de RcloneView en macOS con las opciones avanzadas abiertas: el campo client_id con la indicación Leave blank normally, client_secret, token, auth_url, token_url, client_credentials en false, region global y Hide advanced options" class="img-large img-center" />

El formulario de OneDrive, mostrado arriba al añadir un remoto, tiene los mismos campos avanzados en **Edit Remote**. Con la aplicación predeterminada de rclone, deja **client_id** vacío.

Ahora deberías volver a ver las carpetas del remoto en el Explorer. Si el remoto sigue fallando, elimínalo en **Remote Manager** y vuelve a añadirlo con el mismo nombre (**+ New Remote** → **Microsoft OneDrive** → **Add Remote**), para que los trabajos guardados que usan ese nombre de remoto sigan funcionando.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulario Add Microsoft OneDrive de RcloneView en macOS con el campo Remote name en Work OneDrive, Launch CLI Terminal, Show advanced options y los botones Cancel y Add Remote" class="img-large img-center" />

¿Prefieres la línea de comandos? La pestaña **Terminal** ejecuta rclone directamente, así que `rclone config reconnect WorkOneDrive:` (con el nombre de tu remoto) hace lo mismo ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

### Paso 4 — Ejecuta de nuevo el trabajo fallido

1. En **Job Manager**, selecciona el trabajo y haz clic en **Run**.
2. Observa la pestaña **Transfer** hasta que termine.

Ahora deberías ver una nueva ejecución con el estado **Completed** en el historial del trabajo. Los archivos copiados antes del fallo se omiten, así que la repetición solo transfiere lo que faltaba.

## Confirma que está solucionado

1. Explora dos o tres carpetas del remoto en el Explorer.
2. Comprueba que la última ejecución en Job History muestra **Completed**.
3. Si añadiste `offline_access` en el paso 2, espera más de una hora y vuelve a explorar el remoto. Debería seguir cargando sin un nuevo inicio de sesión.

<RvCta title="Vuelve a conectar OneDrive desde un formulario" subtitle="RcloneView repite el inicio de sesión de Microsoft desde Edit Remote y muestra las ejecuciones fallidas en Job History, así detectas y arreglas un token revocado sin las preguntas de rclone config." bullets={["Vuelve a iniciar sesión desde Edit Remote", "Ejecuciones Errored en Job History", "Alertas por correo con tu propio SMTP"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evita que vuelva a pasar

- **Convierte los cambios de contraseña en un recordatorio.** Cada cambio o restablecimiento de contraseña revoca el token. Vuelve a iniciar sesión en el remoto ese mismo día.
- **Usa el remoto al menos una vez al mes.** Un remoto inactivo durante 90 días pierde su token de actualización. Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) ejecuta la copia de seguridad cada noche, lo que también mantiene el token en uso. Los trabajos programados se ejecutan desde la ventana principal de RcloneView, así que mantén la aplicación abierta (puede quedarse en la bandeja del sistema).
- **Recibe un aviso cuando falle una ejecución.** En Settings → **Interfaces & Notifications** → **Email notifications**, activa **Send email when job completes**, deja **Email Service Type** en **Own SMTP Server** (gratis) y añade tu dirección en **Notification recipients**. ¿No tienes servidor SMTP? RcloneView Email Relay (PLUS) envía el correo sin él. Los correos de ejecuciones programadas necesitan Job Scheduling.
- **¿Aplicación propia? Mantén `offline_access`.** Sin él no hay token de actualización y el remoto falla cada hora.

## ¿Sigue sin funcionar?

Recoge un registro y pide ayuda:

1. Abre Settings → **Embedded Rclone** y activa **Enable rclone Logging**.
2. Pon **Log level** en DEBUG.
3. Haz clic en **Restart Embedded Rclone**.
4. Vuelve a ejecutar el trabajo que falla.
5. Haz clic en **Open log folder** para encontrar el archivo y envíalo, sin tokens ni contraseñas, a rcloneview@bdrive.com o publícalo en el [foro de RcloneView](https://forum.rcloneview.com).

## FAQ

**¿Copiar mi rclone.conf a un segundo equipo causa esto?** No por sí solo. Microsoft indica que los tokens de actualización se sustituyen a sí mismos en cada uso y que los antiguos no se revocan al usarse ([Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)). Las revocaciones vienen de los eventos de contraseña y de administrador indicados arriba.

**¿Perderé archivos o la configuración de los trabajos?** No. Volver a iniciar sesión solo sustituye el token. Tus archivos siguen en OneDrive y tus trabajos siguen apuntando al mismo nombre de remoto.

## Qué es gratis y qué necesita PLUS

- Edit Remote, Remote Manager y volver a iniciar sesión: gratis.
- Job History, la pestaña Log y la pestaña Terminal: gratis.
- Notificaciones por correo con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Configura ahora la alerta por correo para que el próximo token revocado llegue a tu bandeja de entrada esa misma mañana: [Notificaciones de trabajos por correo SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Códigos de error de autenticación y autorización de Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Tokens de actualización en la plataforma de identidad de Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens) · [Ámbitos y permisos en la plataforma de identidad de Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc) · [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)

---

**Guías relacionadas:**

- [Añadir y administrar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Execute and Manage Job](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Notificaciones de trabajos por correo SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Solucionar errores 429 por limitación de OneDrive](https://rcloneview.com/support/blog/fix-onedrive-throttling-429-errors-rcloneview)

<CloudSupportGrid />
