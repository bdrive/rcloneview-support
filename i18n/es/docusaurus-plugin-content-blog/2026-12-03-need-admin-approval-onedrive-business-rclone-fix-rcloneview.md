---
slug: need-admin-approval-onedrive-business-rclone-fix-rcloneview
title: "\"Need admin approval\" al conectar OneDrive for Business — Solución con consentimiento del administrador o tu propia app"
authors:
  - morgan
description: "Soluciona \"Need admin approval\" al conectar OneDrive for Business a rclone o RcloneView: consentimiento del administrador del inquilino o tu propio registro de app en Entra."
keywords:
  - '"Need admin approval" al conectar OneDrive for Business'
  - rclone OneDrive Need admin approval
  - OneDrive for Business rclone consentimiento del administrador
  - Microsoft Entra conceder consentimiento del administrador rclone
  - rclone OneDrive ID de cliente propio inquilino
  - rclone onedrive auth_url token_url ID de inquilino
  - OneDrive Business registro de app inquilino único
  - flujo de consentimiento del administrador Approval required
  - RcloneView OneDrive for Business
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - microsoft-365
  - enterprise
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Need admin approval" al conectar OneDrive for Business — Solución con consentimiento del administrador o tu propia app

:::tip[Respuesta rápida]

- El mensaje viene de tu inquilino de Microsoft 365, no de rclone: los usuarios no pueden dar su consentimiento a la app por sí mismos. Un administrador del inquilino debe conceder el consentimiento a la app, o registrar la app propia de la organización y darte sus ID.
- La vía A es una acción del administrador y un reintento. La vía B es un breve registro de app en Microsoft Entra y luego cuatro campos en **Show advanced options** de RcloneView, sin terminal.
- Añadir el remoto, explorar y los trabajos de Copy o Sync manuales son gratuitos. Programar la copia de seguridad después es la programación de trabajos (PLUS).

:::

Eres el administrador de TI, o quien tiene que pedírselo a uno. Un compañero añade un remoto de OneDrive for Business, el navegador abre el inicio de sesión de Microsoft y, en lugar de una pantalla de consentimiento, aparece "Need admin approval". Otras apps de la misma cuenta siguen funcionando, así que parece que rclone está roto. No lo está: la directiva de consentimiento del inquilino está haciendo su trabajo, y la solución está en el centro de administración de Microsoft Entra.

<!-- truncate -->

## Qué significa "Need admin approval"

Cuando haces clic en **Add Remote** para un remoto de OneDrive, rclone abre el inicio de sesión OAuth de Microsoft y solicita permisos delegados de Microsoft Graph. Según la [documentación de OneDrive](https://rclone.org/onedrive/) de rclone, la solicitud predeterminada es `Files.Read Files.ReadWrite Files.Read.All Files.ReadWrite.All Sites.Read.All offline_access`. Sin `client_id`, rclone usa un ID de cliente compartido por todos los usuarios de rclone.

A diciembre de 2026, la [descripción general del consentimiento](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) de Microsoft describe configuraciones del inquilino que permiten a los usuarios consentir solo apps de editores verificados o apps registradas en el inquilino, y solo para permisos que el administrador clasificó como de bajo impacto, o no permitirlo en absoluto. Si la app o los permisos quedan fuera de esa directiva, el usuario ve "Need admin approval". Si el flujo de consentimiento del administrador está activado, la página muestra en su lugar "Approval required" con un botón **Request approval**.

Un usuario del foro de rclone [informó](https://forum.rclone.org/t/need-admin-approval-when-setting-up-onedrive-business/53092) de que los administradores de su universidad le dijeron que un cambio de Microsoft hacía que las configuraciones nuevas necesitaran aprobación, mientras que los remotos aprobados antes seguían funcionando. Coincide con lo que ven muchos administradores: los remotos existentes van bien, los nuevos fallan.

RcloneView no puede saltarse una directiva del inquilino y no incluye su propio registro de app de Microsoft. La solución siempre es una decisión del administrador.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| El consentimiento de usuario está desactivado en el inquilino | Administrador: **Entra ID** > **Enterprise apps** > **Consent and permissions** muestra que los usuarios no pueden consentir | Vía A: el administrador concede consentimiento para todo el inquilino, o vía B |
| Los usuarios solo pueden consentir editores verificados o apps registradas en el inquilino | La misma página muestra la opción "verified publishers, for selected permissions" | Vía B: una app registrada en tu propio inquilino |
| Los permisos solicitados no están clasificados como de bajo impacto | La directiva permite el consentimiento de usuario, pero solo para permisos seleccionados | Vía A (el administrador consiente los permisos) o vía B con consentimiento del administrador concedido |
| A tu propia app le falta `Sites.Read.All` | No aparece en **API permissions** de la app | Añádelo, o establece `disable_site_permission` de rclone en `true` en **Show advanced options** ([documentación de rclone](https://rclone.org/onedrive/)) |

## Solución paso a paso

### Paso 1 — Reproduce el error y anota lo que dice la página

1. En RcloneView, abre la pestaña **Remote** y haz clic en **+ New Remote**; después elige **Microsoft OneDrive**.
2. Escribe un **Remote name**, por ejemplo `Work OneDrive`.
3. Haz clic en **Add Remote**. El navegador abre la página de inicio de sesión de Microsoft.

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-01.png" alt="Formulario Add Microsoft OneDrive con el nombre de remoto Work OneDrive, Show advanced options y los botones Cancel y Add Remote" class="img-large img-center" />

4. Inicia sesión con la cuenta del trabajo. Verás "Need admin approval" o, si tu inquilino usa el flujo de consentimiento del administrador, "Approval required". En el segundo caso, escribe una justificación y haz clic en **Request approval**; los revisores reciben un correo.

Envía al administrador una captura de la página. Necesita el nombre de la app que aparece.

### Paso 2 — Vía A: el administrador concede consentimiento para todo el inquilino

Estos pasos siguen la guía de Microsoft [Conceder consentimiento del administrador](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) a diciembre de 2026. El administrador necesita al menos el rol Cloud Application Administrator.

1. Inicia sesión en el centro de administración de Microsoft Entra.
2. Ve a **Entra ID** > **Enterprise apps** > **All applications** y busca el nombre de la app del paso 1. Solo aparece si ya está aprovisionada en el inquilino, por ejemplo después de que un usuario consintiera.
3. Abre la app, selecciona **Permissions** en **Security**, revisa la lista y haz clic en **Grant admin consent**.
4. Si llegó una solicitud por el flujo, el administrador puede aprobarla desde las solicitudes pendientes ([revisar solicitudes de consentimiento del administrador](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)).

Muchas organizaciones no consienten una app cuyo ID de cliente comparten todos los usuarios de rclone. Si la tuya dice que no, usa la vía B.

### Paso 3 — Vía B: registra la app propia de tu organización

El administrador crea una app en tu propio inquilino siguiendo los pasos de rclone [Creating Client ID for OneDrive Business](https://rclone.org/onedrive/):

1. En el portal de Azure, abre **App registration** y crea una app. Como tipo de cuenta, elige **Accounts in this organizational directory only** (Single tenant).
2. En **Redirect URI**, selecciona **Web** y escribe `http://localhost:53682/`. Haz clic en **Register** y copia el **Application (client) ID**.
3. En **Certificates & secrets**, haz clic en **New client secret**, define una caducidad y copia de inmediato el **Value** del secreto. Después no podrás verlo.
4. En **API permissions**, haz clic en **Add a permission** > **Microsoft Graph** > permisos delegados y añade `Files.Read`, `Files.ReadWrite`, `Files.Read.All`, `Files.ReadWrite.All`, `offline_access`, `User.Read` y `Sites.Read.All`.
5. Todavía en **API permissions**, haz clic en **Grant admin consent** para que no se vuelva a preguntar a los usuarios.
6. Anota tu ID de inquilino (el ID de directorio de tu organización).

Ahora deberías tener cuatro cosas: ID de cliente, secreto de cliente, ID de inquilino y el consentimiento concedido a la app.

### Paso 4 — Vía B: introduce la app en RcloneView

1. Para un remoto nuevo: pestaña **Remote** > **+ New Remote** > **Microsoft OneDrive**, escribe el **Remote name** y haz clic en **Show advanced options**. Para un remoto existente: pestaña **Remote** > **Remote Manager**, haz clic en **Edit** en su tarjeta y luego en **Show advanced options** (consulta [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)).
2. Rellena los campos:

```
client_id     = <Application (client) ID>
client_secret = <client secret Value>
auth_url      = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize
token_url     = https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token
```

<img src="/support/images/en/captures/macos/new-remote-onedrive-mac-dark-02.png" alt="Add Microsoft OneDrive con las opciones avanzadas visibles: campos client_id, client_secret, token, auth_url, token_url, client_credentials y region" class="img-large img-center" />

3. Haz clic en **Add Remote** (para un remoto existente, guarda el cuadro de diálogo **Edit Remote**) e inicia sesión con la cuenta del trabajo en el navegador.

Ahora deberías ver la pantalla de consentimiento de tu propia app, o ningún aviso si el administrador concedió el consentimiento en el paso 3, y el nuevo remoto se abre en un panel del Explorer.

El formulario es el mismo que rellena `rclone config`, así que escribe el mismo `rclone.conf`. La diferencia es que introduces los valores en campos con etiqueta en lugar de responder preguntas en orden.

## Confirma que está resuelto

1. En el panel del Explorer, abre el remoto de OneDrive y explora algunas carpetas. La barra de ruta muestra el espacio libre de la unidad.
2. Haz una prueba pequeña: en la pestaña **Home**, haz clic en **Copy**, elige una carpeta local como origen y una carpeta de prueba en OneDrive como destino, y haz clic en **Dry run**. La vista previa enumera lo que se transferiría. Haz clic en **Run** para copiar de verdad.
3. Observa la pestaña **Transferring** en la parte inferior de la ventana. Cuando termina la copia, muestra una hora en **Completed at**.

<RvCta title="Resuelve el consentimiento una vez y luego automatiza" subtitle="RcloneView convierte el ID de inquilino, el ID de cliente y el secreto en cuatro campos de formulario y ejecuta tus trabajos de copia de seguridad de OneDrive desde la misma ventana." bullets={["Campos avanzados para client_id, auth_url, token_url", "Vista previa con Dry run antes de cada copia", "Ejecuciones nocturnas con la programación de trabajos (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Controla la caducidad del secreto de cliente.** Cuando el secreto caduca, el inicio de sesión vuelve a fallar. Anota la fecha en el calendario del equipo y renuévalo en **Edit** > **Show advanced options**.
- **Previsualiza antes de reflejar.** Dry run es gratuito; úsalo cada vez que cambies el origen o el destino de un trabajo.
- **Programa la copia de seguridad.** La programación de trabajos (PLUS — incluida en la prueba gratuita de 14 días) ejecuta el trabajo cada día desde el paso **Scheduling** del cuadro de diálogo del trabajo. Consulta [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Recibe un aviso cuando falle.** Las notificaciones por correo con tu propio servidor SMTP son gratuitas. RcloneView Email Relay (PLUS) las envía sin configurar SMTP.

## Preguntas frecuentes

**¿Puedo evitar el aviso sin mi administrador?** No con un inicio de sesión normal. El inquilino decide quién puede consentir y RcloneView no puede cambiarlo.

**¿Por qué siguen funcionando otras apps de mi cuenta?** Recibieron consentimiento antes, tuyo o de un administrador, o piden menos permisos. El consentimiento es por app.

**¿Puede un administrador hacer copia de seguridad del OneDrive de cada usuario sin que cada uno inicie sesión?** rclone admite un flujo OAuth de credenciales de cliente con permisos de aplicación de Graph: establece `client_credentials` en `true`, introduce el `tenant` en las opciones avanzadas y proporciona el `drive_id` de cada usuario. La documentación de rclone describe la configuración y advierte de que cualquiera con el ID de cliente y el secreto puede acceder a esos archivos.

## ¿Sigue sin funcionar?

Recoge un registro: **Settings** > **Embedded Rclone** > activa **Enable rclone Logging**, pon **Log level** en `DEBUG`, reinicia el rclone integrado, vuelve a añadir el remoto y usa **Open log folder** para encontrar el archivo. Publícalo, sin secretos, en el [foro de RcloneView](https://forum.rcloneview.com).

## Qué es gratis y qué necesita PLUS

- New Remote, Edit Remote y las opciones avanzadas: gratis.
- Trabajos de Copy y Sync ejecutados a mano, y Dry run: gratis.
- Notificaciones por correo con tu propio SMTP: gratis.
- Programación de trabajos: PLUS.
- RcloneView Email Relay: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con el remoto conectado, configura la copia de seguridad en sí: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) recorre el cuadro de diálogo del trabajo paso a paso.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: OneDrive](https://rclone.org/onedrive/) · [Microsoft: Descripción general del consentimiento de usuario y administrador](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) · [Microsoft: Conceder consentimiento del administrador para todo el inquilino](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) · [Microsoft: Configurar el flujo de consentimiento del administrador](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)

---

**Guías relacionadas:**

- [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Añadir y administrar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [SharePoint para usuarios empresariales de Microsoft 365](https://rcloneview.com/support/howto/remote-storage-connection-settings/connect-using-cli/add-sharepoint-for-business)
- [Gestionar archivos de OneDrive y la sincronización en la nube con RcloneView](https://rcloneview.com/support/blog/manage-onedrive-cloud-sync-backup-rcloneview)
- [Sincronizar OneDrive con AWS S3 — Copia de seguridad empresarial de nube a nube con RcloneView](https://rcloneview.com/support/blog/sync-onedrive-to-s3-enterprise-backup-rcloneview)
- [Solucionar errores de sincronización de carpetas compartidas de OneDrive — con RcloneView](https://rcloneview.com/support/blog/fix-onedrive-shared-folder-sync-errors-rcloneview)

<CloudSupportGrid />
