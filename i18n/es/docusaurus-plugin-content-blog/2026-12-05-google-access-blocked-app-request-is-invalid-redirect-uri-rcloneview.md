---
slug: google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview
title: "\"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) con tu propio client ID — solución para Google Drive"
authors:
  - steve
description: "Soluciona \"Access blocked: This app's request is invalid\" (Error 400: redirect_uri_mismatch) cuando RcloneView inicia sesión en Google Drive con tu propio client ID."
keywords:
  - '"Access blocked: This app''s request is invalid" (Error 400: redirect_uri_mismatch) con tu propio client ID'
  - rclone redirect_uri_mismatch Google Drive
  - Error 400 redirect_uri_mismatch rclone
  - rclone http://127.0.0.1:53682/ URI de redirección
  - Google Drive client ID propio aplicación de escritorio
  - Access blocked This app's request is invalid rclone
  - RcloneView Google Drive client_id client_secret
  - tipo de cliente OAuth en la consola de Google Cloud rclone
  - solucionar error de inicio de sesión de Google Drive en RcloneView
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "Access blocked: This app's request is invalid" (Error 400: redirect_uri_mismatch) con tu propio client ID — solución para Google Drive

:::tip[Respuesta rápida]

- Google rechaza el inicio de sesión porque el cliente OAuth que creaste no acepta la dirección a la que rclone devuelve el resultado, `http://127.0.0.1:53682/`. Normalmente el cliente se creó como «Web application» en lugar de **Desktop app**.
- Solución: crea un nuevo cliente **Desktop app** (o añade `http://127.0.0.1:53682/` a los URI de redirección autorizados del cliente web), pega el nuevo **client_id** y **client_secret** en RcloneView y vuelve a iniciar sesión. Unos seis pasos, sin terminal.
- Añadir y editar el remoto es gratis. Una copia de seguridad programada encima usa Job Scheduling (PLUS).

:::

Hiciste lo correcto: RcloneView te avisó de que tu remoto de Google Drive usaba el client ID compartido de rclone, así que creaste el tuyo en la consola de Google Cloud. Pegaste el ID y el secreto, hiciste clic en **Save** y, en lugar de la pantalla de consentimiento de Google, el navegador dice «Access blocked: This app's request is invalid» con «Error 400: redirect_uri_mismatch». No hay ningún problema con tu Drive ni con RcloneView; hay que cambiar un ajuste en el lado de Google.

<!-- truncate -->

## Qué significa «Access blocked: This app's request is invalid»

Cuando guardas un remoto de Google Drive, el rclone integrado en RcloneView inicia un inicio de sesión. Abre la página de Google en tu navegador y pide a Google que envíe el resultado a un pequeño receptor en tu propio ordenador. rclone muestra esa dirección en su registro: `Make sure your Redirect URL is set to "http://127.0.0.1:53682/" in your custom config` ([foro de rclone](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852)).

Google comprueba esa dirección con el cliente OAuth cuyo ID introdujiste. A diciembre de 2026, la [guía de OAuth para aplicaciones de escritorio](https://developers.google.com/identity/protocols/oauth2/native-app) de Google dice que el URI de redirección debe coincidir exactamente con uno de los URI de redirección autorizados del cliente, y que `redirect_uri_mismatch` también aparece cuando el URI de redirección no es válido para el tipo de cliente. Una dirección de bucle invertido como `http://127.0.0.1:port` es el método que Google describe para clientes de escritorio.

Así que el error se refiere al cliente que creaste, nunca a tus archivos de Drive. Con un `client_id` vacío, rclone usa el client ID compartido de rclone, por eso el remoto iniciaba sesión antes de que lo cambiaras. RcloneView no incluye un client ID de Google propio.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| El cliente se creó con el tipo de aplicación «Web application» y sin URI de redirección | Consola de Google Cloud > **Clients**: el tipo del cliente es Web application | Crea un cliente **Desktop app** (paso 3) o añade el URI de redirección (paso 4) |
| El URI de redirección de un cliente web no es exacto: `https`, `localhost`, falta el puerto o la barra final | El URI indicado difiere de `http://127.0.0.1:53682/` | Cámbialo exactamente a `http://127.0.0.1:53682/` (paso 4) |
| El client ID de RcloneView pertenece a otro cliente o proyecto | El `client_id` de **Show advanced options** no coincide con el cliente que editaste | Vuelve a copiar **Client ID** y **Client secret** del mismo cliente (paso 5) |
| El inicio de sesión se ejecuta en otra máquina (rclone en un servidor) | Usas un rclone externo, no el integrado | Consulta las preguntas frecuentes; la redirección necesita un navegador en la máquina que ejecuta rclone |

## Solucionarlo paso a paso

### Paso 1 — Encuentra el client ID que usa el remoto

1. En la pestaña **Remote**, haz clic en **Remote Manager** y luego en **Edit** en la tarjeta del remoto de Google Drive.
2. Haz clic en **Show advanced options**.
3. Anota el valor de **client_id**. Termina en `.apps.googleusercontent.com`.

Ahora deberías tener el ID que buscarás en la consola de Google Cloud.

### Paso 2 — Comprueba el tipo del cliente en la consola de Google Cloud

1. Inicia sesión en la [consola de Google Cloud](https://console.cloud.google.com/) y selecciona el proyecto en el que creaste el cliente.
2. Abre **Clients** en el panel izquierdo, la página donde creaste el cliente.
3. Busca el cliente con ese ID y ábrelo.

Ahora deberías ver si es un cliente Desktop o un cliente Web application. Un cliente web es la causa habitual; al usuario del [hilo original del foro](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637) se le indicó que configurara el URI de redirección como `http://127.0.0.1:53682/`.

### Paso 3 — Opción A: crea un cliente Desktop app (recomendado)

Es lo que usan la [guía de rclone](https://rclone.org/drive/#making-your-own-client-id) y nuestra guía [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. En **Clients**, crea un nuevo cliente. En la página **Create OAuth client ID**, establece **Application type** en **Desktop app**. El **Name** predeterminado sirve.
2. Haz clic en **Create**.
3. En el diálogo **OAuth client created**, copia **Client ID** y **Client secret**, o haz clic en **Download JSON**, y luego en **OK**. El secreto no se puede volver a ver después de cerrar el diálogo.

Ahora deberías ver el nuevo cliente Desktop en la lista. Elimina el antiguo cliente web más tarde, cuando el remoto funcione.

### Paso 4 — Opción B: añade el URI de redirección al cliente web

Usa esta opción si quieres conservar el cliente Web application existente.

1. Abre el cliente y busca sus URI de redirección autorizados.
2. Añade exactamente este valor, con `http`, la dirección IP, el puerto y la barra final:

```
http://127.0.0.1:53682/
```

3. Guarda el cliente.

Ahora deberías ver el URI en la lista del cliente. Su ID y su secreto no cambian, así que salta al paso 6.

### Paso 5 — Pega el nuevo ID y secreto en RcloneView

1. Vuelve a abrir el diálogo **Edit Remote** del remoto (paso 1) y haz clic en **Show advanced options**.
2. Sustituye **client_id** y **client_secret** por los valores del paso 3. Copia ambos del mismo cliente.
3. Haz clic en **Save**.

¿Vas a configurar un remoto nuevo? Haz clic en **New Remote** en la pestaña **Remote**, elige **Google Drive**, introduce un **Remote name** y rellena los mismos dos campos en **Show advanced options** antes de hacer clic en **Add Remote**. Mientras `client_id` esté vacío, el formulario muestra el aviso del client ID compartido:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Formulario Add Google Drive con el nombre de remoto Team Drive, el aviso sobre el client ID compartido de rclone y el enlace How to create your own client ID" class="img-large img-center" />

Ahora deberías ver que tu navegador abre la página de inicio de sesión de Google.

### Paso 6 — Vuelve a iniciar sesión

1. Inicia sesión con la cuenta de Google propietaria del Drive. Si la audiencia de tu pantalla de consentimiento es External y la aplicación está en Testing, la cuenta debe estar en la lista de usuarios de prueba de la aplicación.
2. Si Google muestra una advertencia de «aplicación no verificada», haz clic en **Advanced** y luego en **Go to rclone (unsafe)**; Google muestra el nombre de aplicación que elegiste.
3. Permite el acceso.

Ahora deberías ver la página de éxito de rclone en el navegador. Cierra la pestaña y vuelve a RcloneView.

## Confirma que está solucionado

- El remoto se abre en un panel de Explorer y muestra tus carpetas de Drive.
- Vuelve a abrir **Edit Remote**: con `client_id` rellenado, el aviso del client ID compartido ya no aparece.
- Haz una prueba pequeña, por ejemplo un **Copy** de una carpeta con **Dry run** primero, y revisa el resultado en **Job History**.

<RvCta title="Inicia sesión con tu propio client ID de Google" subtitle="RcloneView indica cuándo un remoto de Google Drive aún usa el client ID compartido y recoge client_id y client_secret en un formulario, no en las preguntas de rclone config." bullets={["Aviso en remotos con client_id vacío", "client_id y client_secret en las opciones avanzadas", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Elige Desktop app** para los clientes de rclone. La guía de Google para aplicaciones de escritorio describe la dirección de bucle invertido como el método de redirección de ese tipo de cliente, así que no hay URI de redirección que escribir mal.
- **Vigila la caducidad en Testing.** La documentación de rclone indica que, mientras la aplicación siga en Testing, la autorización de Google caduca al cabo de una semana aproximadamente. Un remoto que funcionaba la semana pasada y ahora no se renueva necesita un nuevo inicio de sesión, no un nuevo cliente; consulta [Solucionar tokens OAuth caducados](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview).
- **Entérate de cuándo se detiene una copia de seguridad.** Si un trabajo de Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) hace copia de seguridad de este Drive cada noche, un inicio de sesión caducado hace que falle. Las Email Notifications a través de tu propio servidor SMTP son gratuitas; RcloneView Email Relay (PLUS) las envía sin configurar SMTP.

## Preguntas frecuentes

**¿Puedo volver al client ID compartido por ahora?** Sí: borra **client_id** y **client_secret** y vuelve a iniciar sesión. El 26 de noviembre de 2026, el autor de rclone [anunció](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google mantendrá el client ID compartido pero lo limitará mucho a partir del 1 de abril de 2027, así que tómalo como algo temporal.

**Mi navegador dice que no puede conectarse a 127.0.0.1:53682.** Es otro problema: el navegador se ejecuta en una máquina distinta de la de rclone. A un usuario del foro de rclone se le indicó que ejecutara el navegador en la máquina donde se ejecuta rclone o que usara la [configuración remota de rclone](https://rclone.org/remote_setup/). Con el rclone integrado de RcloneView, el navegador se abre en tu propio ordenador.

**¿La cuenta de Google de la consola tiene que ser la propietaria del Drive?** No. La guía de rclone dice que cualquier cuenta de Google puede crear el cliente; el propietario del Drive inicia sesión en el paso 6.

## ¿Sigues sin solucionarlo?

Recoge un registro: **Settings** > **Embedded Rclone** > activa **Enable rclone Logging**, establece **Log level** en `DEBUG`, haz clic en **Restart Embedded Rclone**, vuelve a intentar el inicio de sesión y usa **Open log folder** para encontrar el archivo. Publícalo, sin el client ID ni el secreto, en el [foro de RcloneView](https://forum.rcloneview.com).

## Qué es gratis y qué necesita PLUS

- New Remote, Edit Remote, **Show advanced options** y el aviso del client ID compartido: gratis.
- Trabajos Copy ejecutados a mano, Dry Run y Job History: gratis.
- Email Notifications con tu propio SMTP: gratis.
- Job Scheduling: PLUS.
- RcloneView Email Relay: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Si aún no has terminado la pantalla de consentimiento y los ámbitos, sigue [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) desde el paso 2; cubre cada pantalla en orden.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: OAuth 2.0 para aplicaciones de iOS y de escritorio](https://developers.google.com/identity/protocols/oauth2/native-app) · [foro de rclone: aviso sobre la URL de redirección](https://forum.rclone.org/t/notice-make-sure-your-redirect-url-is-set-to-http-127-0-0-1-53682-in-your-custom-config/34852) · [foro de rclone: hilo de Access blocked](https://forum.rclone.org/t/rclone-configuration-access-blocked-this-apps-request-is-invalid/36637)

---

**Guías relacionadas:**

- [Usa tu propio Client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Añadir y gestionar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Solucionar errores 403 y límites de velocidad de Google Drive: guía práctica con RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Gestionar archivos de Google Drive y la sincronización en la nube con RcloneView](https://rcloneview.com/support/blog/manage-google-drive-cloud-sync-backup-rcloneview)
- [Solucionar tokens OAuth caducados en el almacenamiento en la nube — vuelve a conectar con RcloneView](https://rcloneview.com/support/blog/fix-cloud-oauth-token-expired-refresh-rcloneview)

<CloudSupportGrid />
