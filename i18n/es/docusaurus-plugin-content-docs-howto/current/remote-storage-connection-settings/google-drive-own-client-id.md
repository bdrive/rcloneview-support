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

Cuando un remoto de Google Drive no tiene `client_id`, rclone inicia sesión con el **ID de cliente compartido de rclone**. Muchos usuarios de rclone comparten el límite de solicitudes de ese ID de cliente, por lo que un remoto que lo usa puede ir lento o fallar con errores **403**. Además, la documentación de rclone indica que el ID de cliente compartido se está retirando y dejará de funcionar durante 2026.

Cuando `client_id` está vacío, RcloneView muestra este aviso en los diálogos **Add Google Drive** y **Edit Remote**:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-02.png" alt="Add Google Drive dialog showing the shared client ID notice and the How to create your own client ID link" class="img-medium img-center" />

Esta guía explica cómo crear tu propio ID de cliente y secreto de cliente, introducirlos en RcloneView y volver a iniciar sesión.

---

## Paso 1: Crear un ID de cliente en la consola de Google Cloud

Estos pasos siguen la guía de rclone [Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) (la página que abre el enlace **How to create your own client ID**). Google cambia su consola de vez en cuando; si alguna etiqueta no coincide con lo que ves, consulta la guía de rclone.

1. Inicia sesión en la [Google API Console](https://console.developers.google.com/). Sirve cualquier cuenta de Google; no tiene que ser la cuenta propietaria del Google Drive que quieres conectar.
2. Selecciona un proyecto o crea uno nuevo.
3. En **ENABLE APIS AND SERVICES**, busca "Drive" y habilita la **Google Drive API**.
4. Haz clic en **Credentials** en el panel izquierdo (no en **Create credentials**, que abre un asistente).
5. Si aún no has configurado una pantalla de consentimiento OAuth, haz clic en **CONFIGURE CONSENT SCREEN** y luego en **Get started**:
   - Introduce un **Application name** (por ejemplo, `rclone`) y un **User Support Email** (tu propio correo sirve).
   - En **Audience**, selecciona **External**. (Los usuarios de Google Workspace pueden elegir **Internal**; esto limita el uso a los usuarios de tu organización.)
   - Introduce tus datos de contacto, acepta los términos y haz clic en **Create**.
6. Añade los ámbitos (scopes). Haz clic en **Data Access** en el panel izquierdo, haz clic en **Add or remove scopes**, añade estos tres ámbitos (o pégalos en **Manually add scopes**) y haz clic en **Save**:
   - `https://www.googleapis.com/auth/docs`
   - `https://www.googleapis.com/auth/drive`
   - `https://www.googleapis.com/auth/drive.metadata.readonly`
7. Haz clic en **Audience**, haz clic en **+ Add users**, añádete como usuario de prueba y guarda.
8. Ve a **Overview**, haz clic en **Create OAuth client**, elige el tipo de aplicación **Desktop app** y haz clic en **Create**. El nombre predeterminado está bien.
9. Google muestra un **ID de cliente** y un **secreto de cliente**. Copia ambos y guárdalos en un lugar seguro.
10. Si elegiste **External**, ve a **Audience** y haz clic en **PUBLISH APP**. Si el botón aparece desactivado, Google exige primero una página de inicio y un enlace a la política de privacidad en **Branding**; consulta los detalles en la guía de rclone. Si elegiste **Internal**, puedes omitir este paso.

:::tip Testing o publicada
Puedes dejar la app en **Testing**, pero entonces la autorización de inicio de sesión de Google caduca al cabo de una semana aproximadamente y tendrás que volver a iniciar sesión. Publicar la app lo evita. Para uso personal, Google no exige verificar la app; solo verás una advertencia de "unverified app" al iniciar sesión, que puedes aceptar.
:::

---

## Paso 2: Introducir el ID de cliente en RcloneView

### Para un remoto de Google Drive nuevo

1. Haz clic en **`+ New Remote`** en el menú **Remote** y selecciona **Google Drive**.

   <img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-light-01.png" alt="New Remote dialog with the list of providers including Google Drive" class="img-medium img-center" />

2. Introduce un **Remote name**.
3. Haz clic en **`Show advanced options`**. Los campos `client_id` y `client_secret` están en las opciones avanzadas.
4. Pega tu ID de cliente en **`client_id`** y tu secreto de cliente en **`client_secret`**.
5. Haz clic en **`Add Remote`**. El navegador abre la página de inicio de sesión de Google. Inicia sesión y permite el acceso; el remoto se añade.

### Para un remoto de Google Drive existente

1. Abre el diálogo **Edit Remote** del remoto: haz clic en el **icono de engranaje** de la esquina superior derecha del panel del Explorer que muestra el remoto, o haz clic en **Edit** en la tarjeta del remoto en **Remote Manager**. Consulta [Editar la configuración del remoto](/howto/rcloneview-basic/remote-manager#editar-la-configuración-de-un-remoto).
2. Haz clic en **`Show advanced options`**.
3. Pega tu ID de cliente en **`client_id`** y tu secreto de cliente en **`client_secret`**.
4. Haz clic en **`Save`**.

---

## Paso 3: Volver a iniciar sesión

Un inicio de sesión de Google hecho con el ID de cliente compartido no se traslada a tu propio ID de cliente, así que el remoto debe volver a iniciar sesión con el nuevo.

- Al guardar un remoto de Google Drive existente, rclone renueva el inicio de sesión y el navegador abre la página de inicio de sesión de Google, igual que cuando añadiste el remoto por primera vez. Inicia sesión con la cuenta propietaria del Google Drive y permite el acceso.
- Si ves una advertencia de "unverified app", se refiere a la app que creaste en el paso 1. Puedes aceptarla.
- Si el remoto sigue fallando después de guardar, añade un remoto de Google Drive nuevo con el mismo ID de cliente y secreto de cliente (consulta "Para un remoto de Google Drive nuevo" en el paso 2) y luego elimina el remoto antiguo en **Remote Manager**.

En cuanto `client_id` tiene un valor, el aviso del ID de cliente compartido deja de aparecer en el diálogo.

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
