---
slug: google-drive-token-has-been-expired-or-revoked-rcloneview
title: "Google Drive \"Token has been expired or revoked\" — por qué los tokens caducan a los 7 días y cómo solucionarlo"
authors:
  - morgan
description: "Soluciona \"Token has been expired or revoked\" de Google Drive en rclone y RcloneView: por qué una app OAuth en Testing caduca a los 7 días y cómo publicarla e iniciar sesión de nuevo."
keywords:
  - 'Google Drive "Token has been expired or revoked" - por qué los tokens caducan a los 7 días y cómo solucionarlo'
  - '"Token has been expired or revoked" rclone'
  - token de Google Drive en rclone caduca cada 7 días
  - rclone invalid_grant Google Drive
  - estado de publicación Testing de la app OAuth de Google
  - publicar app OAuth de Google Cloud para rclone
  - rclone config reconnect Google Drive
  - token caducado con client ID propio en rclone
  - volver a iniciar sesión en remoto de Google Drive RcloneView
  - refresh token de Google Drive revocado en rclone
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - rclone
  - cloud-sync
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "Token has been expired or revoked" — por qué los tokens caducan a los 7 días y cómo solucionarlo

:::tip[Respuesta rápida]

- Si creaste tu propio client ID de Google Drive y dejaste la app OAuth en **Testing**, Google caduca su inicio de sesión a los 7 días. Publica la app en la consola de Google Cloud y vuelve a iniciar sesión en el remoto.
- Cinco pasos: comprobar el remoto, comprobar el estado de publicación, publicar (o aceptar un nuevo inicio de sesión semanal) e iniciar sesión de nuevo desde **Edit Remote**. Sin terminal.
- Volver a iniciar sesión, el aviso del client ID y las notificaciones por correo con tu propio servidor SMTP son gratuitos. Los trabajos programados (PLUS) y el RcloneView Email Relay (PLUS) están incluidos en la prueba gratuita de 14 días.

:::

Seguiste el consejo, creaste tu propio client ID de Google Drive para rclone y todo funcionó. Una semana después, la copia nocturna falla, `rclone lsd` da error y el registro dice `Token has been expired or revoked`. No cambiaste nada, así que ¿por qué caducó el token y cómo evitas que pase cada lunes?

<!-- truncate -->

## Qué significa "Token has been expired or revoked"

rclone inicia sesión en Google Drive con OAuth. Google le entrega un access token de vida corta y un refresh token de vida larga, y rclone cambia en silencio el refresh token por nuevos access tokens. Este error es la respuesta de Google cuando ese refresh token ya no es válido. rclone no puede arreglarlo solo: el remoto tiene que iniciar sesión de nuevo en un navegador.

El patrón de 7 días tiene una causa bien documentada. La documentación OAuth de Google dice que un proyecto "con una pantalla de consentimiento OAuth configurada para un tipo de usuario externo y un estado de publicación 'Testing' recibe un refresh token que caduca en 7 días" ([Google Identity: refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration), a diciembre de 2026). La documentación de Drive de rclone lo dice claramente: en Testing "todas las autorizaciones caducan al cabo de una semana" ([rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)).

En RcloneView lo ves como un trabajo que termina con el estado **Errored** en Job History, y como el mensaje de Google en la pestaña **Log**. El mismo remoto tampoco carga en el explorador.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| La app OAuth de tu propio client ID es **External** y sigue en **Testing** | Consola de Google Cloud → **Audience** muestra **Publishing status** Testing; el fallo llega una semana después del último inicio de sesión | Publica la app (paso 3) y vuelve a iniciar sesión (paso 5) |
| Quitaste el acceso de la app en tu cuenta de Google | La app ya no aparece en la lista de apps de terceros con acceso a tu cuenta de Google | Vuelve a iniciar sesión (paso 5) |
| El remoto no se usó durante seis meses | Job History no muestra ninguna ejecución correcta en meses | Vuelve a iniciar sesión (paso 5) |
| Más de 100 inicios de sesión de una cuenta de Google con un mismo client ID | Iniciaste sesión con la misma cuenta en muchos PC o remotos; Google descarta el token más antiguo sin avisar | Vuelve a iniciar sesión en el equipo que falló y reutiliza un remoto en lugar de crear otros nuevos |
| Un administrador de Google Workspace restringió el acceso | El inicio de sesión en el navegador se detiene con `admin_policy_enforced` | Pide al administrador que permita la app; desde tu lado no se puede evitar |

Las reglas de seis meses y de 100 tokens vienen de la misma [página de Google](https://developers.google.com/identity/protocols/oauth2#expiration); el caso del administrador se describe en el hilo del foro de rclone [GDrive: Token has been expired or revoked](https://forum.rclone.org/t/gdrive-token-has-been-expired-or-revoked/26080).

## Solución paso a paso

### Paso 1 — Comprueba qué client ID usa el remoto

1. En la pestaña **Remote**, haz clic en **Remote Manager**.
2. Haz clic en **Edit** en la tarjeta del remoto de Google Drive (o en el **gear icon** del panel del explorador que muestra el remoto). Consulta [Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings).
3. Haz clic en **Show advanced options** y mira **client_id**.

Ahora verás una de dos cosas. Un aviso de que el client ID compartido de rclone puede ser lento o devolver 403, con el enlace **How to create your own client ID**, significa que `client_id` está vacío. En ese caso la regla de 7 días de Testing no es tu causa: revisa las demás filas de la tabla y luego ve al paso 5. Si `client_id` contiene un valor que termina en `.apps.googleusercontent.com`, continúa con el paso 2.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Diálogo Add Google Drive de RcloneView en Windows en modo oscuro con el aviso sobre el client ID compartido de rclone, el enlace How to create your own client ID y el nombre de remoto Team Drive" class="img-large img-center" />

El mismo aviso aparece en **Add Google Drive** (arriba) y en **Edit Remote** siempre que `client_id` esté vacío.

### Paso 2 — Comprueba el estado de publicación en Google Cloud

1. Abre la [consola de Google Cloud](https://console.cloud.google.com/) y selecciona el proyecto que contiene tu client ID.
2. Haz clic en **Audience** en el panel izquierdo.

Ahora verás **Publishing status**. **Testing** con tu cuenta en **Test users** confirma la caducidad de 7 días. Si el tipo de usuario es **Internal** (Google Workspace), no hay estado de publicación y esta causa no aplica.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Página Audience de Google Cloud con Publishing status Testing, el botón Publish app atenuado y el panel Add users con un usuario de prueba" class="img-large img-center" />

### Paso 3 — Vía A: publica la app

1. En la página **Audience**, haz clic en **Publish app** y confirma.
2. Si **Publish app** está atenuado ("To publish your app, you must complete your configuration on the Branding page"), abre **Branding**, rellena la página principal de la aplicación, el enlace a la política de privacidad y un dominio autorizado, guarda y vuelve a **Audience**.

Ahora verás **Publishing status** In production. Para uso personal con menos de 100 usuarios, normalmente no hace falta la verificación de la app por parte de Google; al iniciar sesión verás un aviso "unverified app" que puedes aceptar ([documentación de Drive de rclone](https://rclone.org/drive/#making-your-own-client-id)). El token que ya tienes se emitió en Testing, así que vuelve a iniciar sesión en el paso 5 para obtener uno sin el límite de 7 días.

### Paso 4 — Vía B: quédate en Testing e inicia sesión cada semana

Si no puedes rellenar la página Branding, deja la app en **Testing** y repite el paso 5 más o menos una vez por semana. En el foro de rclone, cuando las comprobaciones de Branding bloqueaban la publicación, un usuario aconsejó quedarse en Testing con tu propia cuenta en **Test users** ([hilo del foro](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279)).

Ahora conoces tu calendario: la vía A una vez, la vía B cada semana.

### Paso 5 — Vuelve a iniciar sesión en el remoto

1. Abre de nuevo **Edit Remote** del remoto de Google Drive (paso 1).
2. Haz clic en **Save**. El navegador abre la página de inicio de sesión de Google.
3. Inicia sesión con la cuenta de Google propietaria del Drive. Si elegiste **External**, debe figurar en **Test users**.
4. Si Google muestra el aviso "unverified app", haz clic en **Advanced** y después en **Go to rclone (unsafe)** (Google muestra aquí el nombre de tu propia app).
5. Cuando el navegador muestre la página de éxito de rclone, cierra la pestaña y vuelve a RcloneView.

Ahora las carpetas del remoto vuelven a cargarse en el explorador. Si el remoto sigue fallando, añade un nuevo remoto de Google Drive con el mismo client ID y secret, y elimina el antiguo en **Remote Manager**, como describe la [guía del client ID propio](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

¿Prefieres la línea de comandos? La pestaña **Terminal** ejecuta rclone directamente, así que `rclone config reconnect gdrive:` (con el nombre de tu remoto) hace el mismo nuevo inicio de sesión ([rclone config reconnect](https://rclone.org/commands/rclone_config_reconnect/)).

## Confirma que está solucionado

1. Abre el remoto en un panel del explorador y recorre dos o tres carpetas.
2. Ejecuta el trabajo que falló. En Job History, la nueva ejecución debería mostrar **Completed**.
3. Si publicaste en el paso 3, la prueba real llega la semana que viene: el trabajo sigue funcionando pasado el día 7 sin otro inicio de sesión.

<RvCta title="Vuelve a iniciar sesión en Google Drive desde un formulario" subtitle="RcloneView señala los remotos de Google Drive sin client ID propio y repite el inicio de sesión de Google desde Edit Remote, sin preguntas de rclone config." bullets={["Aviso en remotos con client_id vacío", "Job History marca como Errored las ejecuciones fallidas", "Ejecuciones programadas con avisos por correo (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Publica la app** (paso 3). Elimina la caducidad semanal de raíz.
- **Entérate el mismo día.** Las notificaciones por correo con tu propio servidor SMTP son gratuitas y envían un correo cuando termina un trabajo, así que una ejecución fallida aparece en tu bandeja de entrada en lugar de una semana después. ¿No tienes servidor SMTP? El RcloneView Email Relay (PLUS — incluido en la prueba gratuita de 14 días) envía el correo sin él.
- **Ejecútalo con un horario.** Job Scheduling (PLUS) ejecuta la copia de seguridad cada noche; los correos de ejecuciones programadas lo necesitan. Remote Control (PLUS) puede publicar el estado del trabajo en Slack, Discord o Telegram.

¿Usas el client ID compartido? El autor de rclone informó el 26 de noviembre de 2026 de que Google mantendrá el client ID integrado de rclone, pero lo limitará fuertemente a partir del 1 de abril de 2027 ([foro de rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)). Crear tu propio client ID y publicarlo resuelve ambos problemas.

## ¿Sigues atascado?

Recopila un registro y pide ayuda:

1. Abre Settings → **Embedded Rclone** y activa **Enable rclone Logging**.
2. Ajusta **Log level** a DEBUG.
3. Haz clic en **Restart Embedded Rclone**.
4. Vuelve a ejecutar el trabajo que falla.
5. Haz clic en **Open log folder** para encontrar el archivo y envíalo a rcloneview@bdrive.com o publícalo (sin secretos) en el [foro de RcloneView](https://forum.rcloneview.com).

## Preguntas frecuentes

**¿Se pierden mis datos cifrados si el token caducó bajo un remoto Crypt?** No. El remoto Crypt envuelve al remoto de Google Drive; en cuanto el remoto de Drive vuelve a iniciar sesión, la vista Crypt funciona con las mismas contraseñas.

**¿Funciona la solución con una cuenta del Programa de Protección Avanzada (Advanced Protection) de Google?** Puede que no. Un usuario del foro de rclone informó de que Advanced Protection bloqueó un client ID sin verificar con `Error 400: policy_enforced` tanto en Testing como en producción ([informe](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

## Qué es gratis y qué necesita PLUS

- Edit Remote, volver a iniciar sesión y el aviso del client ID compartido: gratis.
- Job History, la pestaña Log y la pestaña Terminal: gratis.
- Notificaciones por correo con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling y Remote Control (Slack, Discord, Telegram): PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Si aún no has creado tu propio client ID, o quieres rehacerlo como app publicada, sigue paso a paso [Usar tu propio client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Google Identity: Using OAuth 2.0 to Access Google APIs](https://developers.google.com/identity/protocols/oauth2#expiration) · [rclone: Google Drive](https://rclone.org/drive/#making-your-own-client-id) · [foro de rclone: Google Drive and Google Photos users — action required](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guías relacionadas:**

- [Usar tu propio client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Añadir y gestionar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Crear tu propio client ID de Google Drive para rclone — paso a paso](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Notificaciones de trabajos por correo SMTP — mantente al tanto de la sincronización](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
