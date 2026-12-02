---
sidebar_position: 13
description: Crea tu propio ID de cliente OAuth de Google Drive en la consola de Google Cloud e introdúcelo en RcloneView para que tu remoto de Google Drive deje de usar el ID de cliente compartido de rclone.
keywords:
  - rcloneview
  - rclone
  - google drive
  - client_id
  - client_secret
  - OAuth
  - google cloud console
  - 403
  - rate limit
  - Remote Connection
  - remote storage
tags:
  - Remote-Storage
  - google-drive
  - OAuth
  - remote-connection
  - cloud-storage
date: 2026-12-02
author: Jay
---

# Usar tu propio ID de cliente de Google Drive

Cuando un remoto de Google Drive no tiene `client_id`, rclone inicia sesión con el **ID de cliente compartido de rclone**. Muchos usuarios de rclone comparten el límite de solicitudes de ese ID de cliente, por lo que un remoto que lo usa puede ir lento o fallar con errores **403**. La documentación de rclone indica que el ID de cliente compartido se está retirando, y el 26 de noviembre de 2026 el autor de rclone [anunció en el foro de rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google lo mantendrá, pero lo limitará con dureza a partir del 1 de abril de 2027.

Cuando `client_id` está vacío, RcloneView muestra este aviso en los diálogos **Add Google Drive** y **Edit Remote**:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Esta guía explica cómo crear tu propio ID de cliente y secreto de cliente en la consola de Google Cloud, introducirlos en RcloneView y volver a iniciar sesión. Los pasos 1 a 5 se hacen en la consola de Google Cloud; los pasos 6 y 7, en RcloneView.

¿Prefieres verlo? Este video de 3 minutos sigue cada paso de abajo, con subtítulos en inglés.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

Estos pasos siguen la guía de rclone [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (la página que abre el enlace **How to create your own client ID**) y corresponden a la consola de Google Cloud de diciembre de 2026. Google cambia su consola de vez en cuando; si alguna etiqueta no coincide con lo que ves, consulta la guía de rclone.

---

## Paso 1: Crear un proyecto y habilitar la Google Drive API

1. Inicia sesión en la [consola de Google Cloud](https://console.cloud.google.com/). Sirve cualquier cuenta de Google; no tiene que ser la cuenta propietaria del Google Drive que quieres conectar.
2. Abre el selector de proyectos en la parte superior de la página y crea un proyecto nuevo (o selecciona uno existente). Introduce un **Project name** (por ejemplo, `rcloneview-client-id`) y haz clic en **Create**. Si inicias sesión con una cuenta de Google Workspace, también aparece el campo **Organization** con el dominio de tu organización (la captura de abajo se tomó con una cuenta de Workspace); déjalo como está. Con una cuenta personal de Google (Gmail) no hay campo **Organization**; **Location** muestra **No organization**, y también puedes dejarlo como está.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-new-project.png" alt="Google Cloud New Project page with the project name rcloneview-client-id and the Create button" class="img-large img-center" />

3. Comprueba que el proyecto nuevo está seleccionado en la parte superior de la página. Busca **Google Drive API** en la barra de búsqueda, ábrela y haz clic en **Enable**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Google Drive API product details page with the Enable button" class="img-large img-center" />

---

## Paso 2: Configurar la pantalla de consentimiento OAuth

1. Ve a **APIs & Services** › **Credentials** (haz clic en **Credentials** en el panel izquierdo, no en **Create credentials**, que abre un asistente). Un banner indica "Remember to configure the OAuth consent screen". Haz clic en **Configure consent screen** y luego en **Get started**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-credentials-configure-consent-screen.png" alt="Credentials page with the banner asking to configure the OAuth consent screen and the Configure consent screen button" class="img-large img-center" />

2. Se abre el asistente **Project configuration**. En **1 App Information**, introduce un **App name** (por ejemplo, `rclone`), elige un **User support email** (tu propio correo sirve) y haz clic en **Next**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-app-information.png" alt="Project configuration wizard, App Information step with the App name rclone and a user support email" class="img-large img-center" />

3. En **2 Audience**, selecciona **External** y haz clic en **Next**. Si usas una cuenta de Google Workspace y solo las personas de tu organización usarán este ID de cliente, puedes seleccionar **Internal**; así no necesitas usuarios de prueba ni publicar la app (paso 4).

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Project configuration wizard, Audience step with Internal and External options and External selected" class="img-large img-center" />

4. En **3 Contact Information**, introduce una dirección de correo en la que Google pueda avisarte sobre el proyecto y haz clic en **Next**.
5. En **4 Finish**, marca **I agree to the Google API Services User Data Policy**, haz clic en **Continue** y después en **Create**.

---

## Paso 3: Añadir los ámbitos (scopes) de Google Drive

1. Haz clic en **Data Access** en el panel izquierdo y luego en **Add or remove scopes**. Se abre el panel **Update selected scopes**.
2. Desplázate hasta **Manually add scopes**, pega estos tres ámbitos (uno por línea o separados por comas) y haz clic en **Add to table**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Update selected scopes panel with the three Google Drive scopes pasted into Manually add scopes" class="img-large img-center" />

3. Los tres ámbitos aparecen al principio de la tabla, ya marcados. Haz clic en **Update** en la parte inferior del panel.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-scopes-update.png" alt="Update selected scopes panel with the docs, drive and drive.metadata.readonly scopes checked and the Update button" class="img-large img-center" />

4. De vuelta en la página **Data Access**, los ámbitos aparecen en **Your sensitive scopes** y **Your restricted scopes**. Haz clic en **Save** en la parte inferior de la página. Los ámbitos no se guardan hasta que haces clic en **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-save-scopes.png" alt="Data Access page listing the auth/docs scope under sensitive scopes and the auth/drive scopes under restricted scopes, with the Save button" class="img-large img-center" />

---

## Paso 4: Añadirte como usuario de prueba

Omite este paso si seleccionaste **Internal** en el paso 2.

1. Haz clic en **Audience** en el panel izquierdo. En **Test users**, haz clic en **+ Add users**.
2. Introduce la dirección de correo de la cuenta de Google propietaria del Google Drive que quieres conectar y haz clic en **Save**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Audience page with Publishing status Testing, a greyed-out Publish app button, and the Add users panel with one test user and the Save button" class="img-large img-center" />

El **Publishing status** es ahora **Testing**. El botón **Publish app** permanece desactivado ("To publish your app, you must complete your configuration on the Branding page") hasta que completes la página **Branding**: una página de inicio de la aplicación, un enlace a la política de privacidad y un dominio autorizado (authorized domain). Consulta los detalles en la guía de rclone. Puedes usar el ID de cliente en **Testing** sin publicar la app.

:::tip Testing o publicada
Puedes dejar la app en **Testing**, pero entonces la autorización de inicio de sesión de Google caduca al cabo de una semana aproximadamente y tendrás que volver a iniciar sesión. Publicar la app lo evita. Para uso personal (menos de 100 usuarios), normalmente Google no exige verificar la app; solo verás una advertencia de "unverified app" al iniciar sesión, que puedes aceptar.
:::

---

## Paso 5: Crear el ID de cliente OAuth

1. Haz clic en **Clients** en el panel izquierdo y crea un cliente nuevo. En la página **Create OAuth client ID**, elige **Desktop app** como **Application type**. El **Name** predeterminado (por ejemplo, `Desktop client 1`) está bien. Haz clic en **Create**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-create-oauth-client-desktop-app.png" alt="Create OAuth client ID page with Application type Desktop app, the name Desktop client 1 and the Create button" class="img-large img-center" />

2. El diálogo **OAuth client created** muestra tu **Client ID** y tu **Client secret**. Copia ambos con los botones de copiar y guárdalos en un lugar seguro, o haz clic en **Download JSON**. Después, haz clic en **OK**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="OAuth client created dialog with the Client ID, the masked Client secret, the warning that the secret cannot be viewed again, and the Download JSON and OK buttons" class="img-large img-center" />

:::warning Copia el secreto de cliente antes de cerrar el diálogo
Después de cerrar el diálogo **OAuth client created**, ya no puedes ver ni descargar el secreto de cliente. El ID de cliente siempre puedes encontrarlo en **Clients**, pero si pierdes el secreto tendrás que crear un cliente nuevo. Copia el secreto de cliente o haz clic en **Download JSON** antes de hacer clic en **OK**, y no lo compartas.
:::

---

## Paso 6: Introducir el ID de cliente en RcloneView

### Para un remoto de Google Drive existente

1. Abre el diálogo **Edit Remote** del remoto: en la pestaña **Remote**, haz clic en **Remote Manager** y luego en **Edit** en la tarjeta del remoto de Google Drive. También puedes hacer clic en el **icono de engranaje** de la esquina superior derecha del panel del Explorer que muestra el remoto. Consulta [Editar la configuración del remoto](/howto/rcloneview-basic/remote-manager#editar-la-configuración-de-un-remoto). El diálogo muestra el aviso del ID de cliente compartido.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-shared-client-id-notice.png" alt="RcloneView Remote Manager with the Edit Google Drive dialog showing the shared client ID notice and the Show advanced options link" class="img-large img-center" />

2. Haz clic en **`Show advanced options`**. Aparecen los campos **`client_id`** y **`client_secret`**.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-advanced-options.png" alt="Edit Google Drive dialog with advanced options shown, including the empty client_id and client_secret fields" class="img-large img-center" />

3. Pega tu ID de cliente en **`client_id`** y tu secreto de cliente en **`client_secret`**. En cuanto `client_id` tiene un valor, el aviso del ID de cliente compartido desaparece.

   <img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Edit Google Drive dialog with client_id and client_secret filled in and the shared client ID notice gone" class="img-large img-center" />

4. Haz clic en **`Save`** y continúa con el paso 7.

### Para un remoto de Google Drive nuevo

1. Haz clic en **`+ New Remote`** en el menú **Remote** y selecciona **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Introduce un **Remote name**.
3. Haz clic en **`Show advanced options`**. Los campos `client_id` y `client_secret` están en las opciones avanzadas.
4. Pega tu ID de cliente en **`client_id`** y tu secreto de cliente en **`client_secret`**.
5. Haz clic en **`Add Remote`** y continúa con el paso 7.

---

## Paso 7: Iniciar sesión en Google

Un inicio de sesión de Google hecho con el ID de cliente compartido no se traslada a tu propio ID de cliente, así que el remoto debe volver a iniciar sesión con el nuevo.

1. Al hacer clic en **`Save`** (o **`Add Remote`**), el navegador abre la página de inicio de sesión de Google, igual que cuando añadiste el remoto por primera vez.
2. Inicia sesión con la cuenta propietaria del Google Drive (si seleccionaste **External**, debe ser un usuario de prueba que añadiste en el paso 4) y permite el acceso.
3. Mientras la app está en **Testing**, Google puede mostrar una advertencia de "unverified app". Se refiere a la app que creaste en el paso 2. Haz clic en **Advanced** y luego en **Go to rclone (unsafe)** (Google muestra el nombre de app que escribiste en el paso 2).
4. El navegador muestra la página de éxito de rclone. Puedes cerrar la pestaña del navegador y volver a RcloneView.

Si el remoto sigue fallando después de guardar, añade un remoto de Google Drive nuevo con el mismo ID de cliente y secreto de cliente (consulta "Para un remoto de Google Drive nuevo" en el paso 6) y luego elimina el remoto antiguo en **Remote Manager**.

### Comprobar el resultado

Vuelve a abrir el diálogo **Edit Remote**. Como `client_id` ya tiene un valor, el aviso del ID de cliente compartido deja de aparecer.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Edit Google Drive dialog reopened after saving, without the shared client ID notice" class="img-large img-center" />

Ahora tu remoto usa su propio límite de solicitudes en lugar del límite que comparten muchos usuarios de rclone, así que navegar por las carpetas suele ser más rápido y es menos probable que falle con errores **403**.

:::note Google Photos
Los remotos de Google Photos también necesitan su propio ID de cliente, con un procedimiento distinto (la Photos Library API y sus ámbitos). Consulta la guía de rclone [Google Photos: Making your own client_id](https://rclone.org/googlephotos/#making-your-own-client-id).
:::

:::info rclone externo
Esta guía supone el rclone integrado de RcloneView, que puede abrir un navegador en tu equipo para iniciar sesión. Para un rclone que se ejecuta en un servidor sin navegador, consulta [Añadir Google Drive a un Rclone externo en AWS EC2](/howto/remote-storage-connection-settings/ec2-google-drive-connection).
:::

---

## Guías relacionadas

- [Inicio de sesión automático (OneDrive, Box ...)](/howto/remote-storage-connection-settings/add-oath-online-login)
- [Editar la configuración del remoto](/howto/rcloneview-basic/remote-manager#editar-la-configuración-de-un-remoto)
- [Google Shared Drive (CLI)](/howto/remote-storage-connection-settings/connect-using-cli/add-google-shared-drive)
- [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)
