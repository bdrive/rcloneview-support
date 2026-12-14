---
slug: google-error-403-access-denied-developer-hasnt-given-you-access-rcloneview
title: "Google \"Error 403: access_denied\" (app no verificada / sin acceso de desarrollador) con tu propio client ID — Solución para Google Drive"
authors:
  - tayson
description: "Soluciona el error de Google \"Error 403: access_denied\" cuando RcloneView inicia sesión en Google Drive con tu propio client ID: añade la cuenta como usuario de prueba o publica la app."
keywords:
  - 'Google "Error 403: access_denied" app no verificada sin acceso de desarrollador con tu propio client ID'
  - The developer hasn't given you access to this app rclone
  - Error 403 access_denied rclone Google Drive
  - rclone Google Drive usuario de prueba pantalla de consentimiento OAuth
  - Google Drive client ID propio access denied solución
  - app is currently being tested and hasn't been verified by Google
  - RcloneView Google Drive client_id error de inicio de sesión
  - publicar app OAuth de Google para rclone
  - consola de Google Cloud Audience usuarios de prueba
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google "Error 403: access_denied" (app no verificada / sin acceso de desarrollador) con tu propio client ID — Solución para Google Drive

:::tip[Respuesta rápida]

- Google bloquea el inicio de sesión porque la cuenta de Google que elegiste no está en la lista **Test users** de la app OAuth que creaste, y esa app sigue en **Testing**.
- Solución: en la consola de Google Cloud abre **Audience**, haz clic en **+ Add users**, añade la dirección exacta de Gmail o Workspace propietaria del Drive y vuelve a iniciar sesión en el remoto desde RcloneView. Cuatro pasos, sin terminal.
- Editar el remoto e iniciar sesión es gratis. Ejecutar la copia de seguridad del Drive según un horario usa Job Scheduling (PLUS).

:::

Eres nuevo en las copias de seguridad en la nube, seguiste el consejo de dejar de usar el client ID compartido de rclone y creaste el tuyo en la consola de Google Cloud. Luego RcloneView abrió el navegador, elegiste tu cuenta de Google y Google respondió con una página roja en lugar de la pantalla de consentimiento. La buena noticia: tu Drive y tu remoto están bien. Google solo está revisando una lista que todavía no has rellenado.

<!-- truncate -->

## Qué significa "Error 403: access_denied"

El mensaje completo dice:

```
Error 403: access_denied
The developer hasn't given you access to this app. It's currently being tested and it hasn't been verified by Google. If you think you should have access, contact the developer.
```

"El desarrollador" eres tú. Al crear el client ID también creaste una pequeña app OAuth en la pantalla de consentimiento, y su estado de publicación empieza como **Testing**. A diciembre de 2026, la página de ayuda de Google [Manage App Audience](https://support.google.com/cloud/answer/15549945) indica que una app External en Testing solo pueden usarla los usuarios de prueba registrados para ella, hasta 100. Cualquier otra cuenta se rechaza con este 403.

Eso es exactamente lo que le pasó a un usuario del foro de rclone que inició sesión con una cuenta personal de Google One: quien le ayudó explicó que las cuentas personales siempre son External y que una app en Testing necesita que la cuenta se añada como usuario de prueba ([hilo del foro](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)).

El error aparece en el paso de inicio de sesión de Google, después de hacer clic en **Save** o **Add Remote** en RcloneView. RcloneView no tiene una app de Google verificada propia; el inicio de sesión siempre usa el client ID del remoto o, cuando ese campo está vacío, el compartido de rclone.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| La cuenta nunca se añadió como usuario de prueba | **Audience** muestra **Publishing status** **Testing** y tu dirección no aparece en **Test users** | Añádela (paso 2) |
| Se eligió otra cuenta de Google en el navegador | El selector mostró varias cuentas; la que pulsaste no es la propietaria del Drive | Vuelve a iniciar sesión y elige el usuario de prueba (paso 3) |
| El usuario de prueba se añadió a otro proyecto | El proyecto seleccionado arriba en la consola no es el que contiene tu client ID en **Clients** | Cambia de proyecto y añade el usuario allí (pasos 1–2) |
| El client ID pertenece al proyecto de otra persona | Copiaste un ID de un amigo o de un tutorial | Crea tu propio cliente (consulta la guía del paso 1) |

## Solución paso a paso

### Paso 1 — Encuentra el proyecto del client ID

1. En RcloneView, abre la pestaña **Remote**, haz clic en **Remote Manager** y luego en **Edit** en el remoto de Google Drive.
2. Haz clic en **Show advanced options** y copia el valor de **client_id** (termina en `.apps.googleusercontent.com`).
3. Inicia sesión en la [consola de Google Cloud](https://console.cloud.google.com/), selecciona tu proyecto arriba y abre **Clients** en el panel izquierdo.

Ahora deberías ver un cliente con el mismo ID. Si ninguno coincide, cambia de proyecto hasta encontrarlo. Si nunca creaste un cliente, sigue primero [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id); recorre cada pantalla de la consola.

### Paso 2 — Opción A: añade al propietario del Drive como usuario de prueba

1. En el mismo proyecto, haz clic en **Audience** en el panel izquierdo.
2. En **Test users**, haz clic en **+ Add users**.
3. Escribe la dirección de correo de la cuenta de Google propietaria del Drive, tal como aparece en Gmail, y haz clic en **Save**.

Ahora deberías ver la dirección en **Test users**, mientras **Publishing status** sigue mostrando **Testing**. Nuestra [guía del client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) muestra esta página en su paso 4.

### Paso 3 — Vuelve a iniciar sesión en el remoto desde RcloneView

1. De vuelta en RcloneView, abre otra vez **Edit Remote** del remoto de Google Drive y haz clic en **Save**. El navegador abre la página de inicio de sesión de Google.
2. Elige la cuenta que acabas de añadir. Si el navegador tiene varias cuentas de Google abiertas, comprueba la dirección antes de hacer clic.
3. Ahora Google muestra un aviso "unverified app" en lugar del 403. Es lo esperado con tu propia app en Testing: haz clic en **Advanced**, luego en **Go to rclone (unsafe)** (Google muestra el nombre de app que elegiste) y permite el acceso.
4. Cuando aparezca la página de éxito de rclone, cierra la pestaña.

¿Añades un remoto nuevo en lugar de editarlo? Usa **New Remote** en la pestaña **Remote**, elige **Google Drive**, escribe un **Remote name**, abre **Show advanced options**, pega **client_id** y **client_secret** y haz clic en **Add Remote**. Mientras **client_id** esté vacío, el formulario avisa de que el client ID compartido de rclone puede ser lento o devolver 403:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Formulario Add Google Drive de RcloneView en modo oscuro con el nombre de remoto Team Drive, un aviso sobre el client ID compartido de rclone y el enlace How to create your own client ID" class="img-large img-center" />

### Paso 4 — Opción B: publica la app (opcional)

La opción A basta para una persona. Publicar vale la pena si te cansa volver a iniciar sesión cada semana, porque la página de Google [Manage App Audience](https://support.google.com/cloud/answer/15549945) indica, a diciembre de 2026, que la autorización de un usuario de prueba caduca siete días después del consentimiento.

1. Abre **Branding** y rellena lo que pide el botón **Publish app**: una página de inicio de la aplicación, un enlace a la política de privacidad y un dominio autorizado.
2. Abre **Audience** y haz clic en **Publish app**.
3. Vuelve a iniciar sesión en el remoto como en el paso 3.

Ahora deberías ver un estado de publicación de producción en **Audience**. Google sigue mostrando el aviso "unverified app" al iniciar sesión, que puedes aceptar para tu propia app; la guía de rclone, [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id), explica los detalles.

## Confirma que está solucionado

1. El remoto se abre en un panel del explorador y muestra las carpetas principales de tu Drive.
2. Abre **Edit Remote** una vez más: con **client_id** rellenado, el aviso del client ID compartido ha desaparecido.
3. Copia una carpeta pequeña a tu ordenador y obsérvala en la pestaña **Transfer** de la parte inferior de la ventana: debería terminar con una hora en la columna **Completed at**.

<RvCta title="Pega tu propio client ID de Google, sin preguntas" subtitle="RcloneView señala los remotos de Google Drive que aún usan el client ID compartido y te deja introducir client_id y client_secret en un formulario en lugar de en las preguntas de rclone config." bullets={["Aviso en remotos con client_id vacío", "Edit Remote vuelve a abrir el inicio de sesión de Google", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

- **Añade todas las cuentas desde el principio.** Si el Drive de tu pareja o de un segundo Gmail va a usar el mismo client ID, pon cada dirección en **Test users** antes del primer inicio de sesión. El anuncio de rclone, citado en el [foro de rclone](https://forum.rclone.org/t/clientid-automation-winter-is-coming-deadline-closing-in/54145), dice que solo necesitas un client ID y un secret, y que puedes añadirlos a todos tus remotos de Google Drive.
- **Planifica la caducidad de 7 días.** En Testing, el inicio de sesión caduca a la semana y el remoto deja de actualizarse. El artículo de continuación [Google Drive "Token has been expired or revoked"](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview) explica las dos salidas.
- **Entérate de una copia fallida.** Cuando la copia del Drive se ejecute cada noche con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días), un inicio de sesión caducado hará que el trabajo falle en silencio. Email Notifications con tu propio servidor SMTP es gratis; RcloneView Email Relay (PLUS) los envía sin configurar SMTP.
- **Previsualiza primero.** Antes de una primera copia grande, ejecuta **Dry Run** (gratis) y lee la lista de archivos.

## Preguntas frecuentes

**¿Tengo que hacer que Google verifique mi app?** No para tu propio uso. En el [hilo del foro de rclone sobre este error](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814), quien ayuda explica que una app en Testing funciona en cuanto tu cuenta es usuario de prueba, y que el largo proceso de verificación llega al pasar la app a producción. Nuestra [guía del client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) añade que, para uso personal con menos de 100 usuarios, normalmente no se requiere verificación: aceptas el aviso "unverified app" al iniciar sesión.

**Uso Google Workspace. ¿Puedo saltarme los usuarios de prueba?** Si todas las personas que inician sesión pertenecen a tu organización, puedes poner la audiencia en **Internal** al configurar la pantalla de consentimiento; las apps Internal no necesitan usuarios de prueba ni tienen estado Testing.

**¿La página de aviso dirá "rclone"?** Muestra el **App name** que escribiste en la pantalla de consentimiento, así que si llamaste a la app `rclone`, el enlace dice **Go to rclone (unsafe)**.

## ¿Sigues atascado?

Activa el registro: **Settings** > **Embedded Rclone** > **Enable rclone Logging**, pon **Log level** en DEBUG, haz clic en **Restart Embedded Rclone**, vuelve a iniciar sesión y luego haz clic en **Open log folder**. Elimina el client secret y el token del archivo y publícalo en el [foro de RcloneView](https://forum.rcloneview.com).

## Qué es gratis y qué necesita PLUS

- New Remote, Edit Remote, **Show advanced options** y el aviso del client ID compartido: gratis
- Trabajos Copy manuales, Dry Run y Job History: gratis
- Email Notifications con tu propio servidor SMTP: gratis
- Job Scheduling: PLUS
- RcloneView Email Relay: PLUS

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con el inicio de sesión funcionando, configura tu primera copia de seguridad real del Drive: [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) muestra los cuatro pasos del trabajo, del origen a la programación.

**[Descarga RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Google Cloud: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [foro de rclone: hilo sobre Error 403 access_denied](https://forum.rclone.org/t/after-completing-the-setup-wizard-and-launching-the-rclone-on-windows-10-the-message-error-403-access-denied-appears/24814)

---

**Guías relacionadas:**

- [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Google Drive "Token has been expired or revoked": por qué los tokens caducan a los 7 días y cómo solucionarlo](https://rcloneview.com/support/blog/google-drive-token-has-been-expired-or-revoked-rcloneview)
- [¿Google Drive lento o con 403 en rclone? Probablemente sea tu client ID](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Google Drive "User rate limit exceeded" tras 750 GB: el límite diario de subida explicado](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)

<CloudSupportGrid />
