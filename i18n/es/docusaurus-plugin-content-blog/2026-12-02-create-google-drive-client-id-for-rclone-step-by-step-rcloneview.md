---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Crea tu propio ID de cliente de Google Drive para rclone — paso a paso (2026)"
authors:
  - tayson
description: "Crea tu propio ID de cliente de Google Drive para rclone paso a paso: configuración en Google Cloud, usuarios de prueba, el límite de 7 días en estado Testing y cómo introducirlo en RcloneView."
keywords:
  - crear tu propio ID de cliente de Google Drive para rclone
  - ID de cliente de Google Drive rclone
  - rclone client_id client_secret
  - ID de cliente compartido de rclone retirado
  - cliente OAuth de Google Drive aplicación de escritorio
  - Google OAuth Testing 7 días token caducado
  - rclone access_denied usuario de prueba
  - rclone redirect_uri_mismatch Google Drive
  - rclone Google Drive 403 userRateLimitExceeded
  - RcloneView ID de cliente de Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Crea tu propio ID de cliente de Google Drive para rclone — paso a paso (2026)

:::tip[Respuesta rápida]

- Crea un cliente OAuth de tipo **Desktop app** en la consola de Google Cloud, pega su `client_id` y su `client_secret` en tu remoto de Google Drive e inicia sesión de nuevo en Google.
- 8 pasos: 5 en la consola de Google Cloud, 3 en RcloneView, sin terminal. Ten a mano una cuenta de Google y RcloneView 1.7 o posterior.
- La parte de RcloneView (el aviso del ID de cliente compartido, New Remote, Edit Remote) es gratuita. Job Scheduling (PLUS) ayuda más adelante con copias que superen el límite diario de subida de Google.

:::

Ejecutas rclone desde la terminal y tu remoto de Google Drive todavía tiene un `client_id` vacío, así que usa el ID de cliente compartido de rclone. Muchos usuarios comparten su límite de solicitudes, por lo que los listados pueden ser lentos o fallar con errores 403, y rclone ahora pide a todos que creen el suyo. A continuación: primero la consola de Google Cloud y después el mismo remoto en RcloneView, sin las preguntas de `rclone config`.

<!-- truncate -->

## Antes de empezar

- Una cuenta de Google para el proyecto de Google Cloud (no hace falta que sea la propietaria del Drive) y el correo de cada cuenta cuyo Drive vayas a conectar.
- RcloneView 1.7 o posterior en Windows, macOS o Linux. ¿No ves el aviso en el paso 1? Actualiza desde la [página de descarga](https://rcloneview.com/src/download.html).
- Remotos en otro equipo: **Import remotes from a file…** en Remote Manager (PLUS — incluido en la prueba gratuita de 14 días; Remote Import & Export tiene además su propia prueba de 7 días) lee un `rclone.conf` copiado.

Por qué ahora: a diciembre de 2026, la [documentación](https://rclone.org/drive/#making-your-own-client-id) de rclone dice que el ID de cliente compartido se está retirando («is being retired»); el 26 de noviembre de 2026 el autor de rclone [publicó](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que, en su lugar, Google lo limitará con dureza a partir del 1 de abril de 2027.

¿Prefieres verlo? Este vídeo de 3 minutos sigue los mismos pasos.

<div style={{position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '1.5rem'}}>
  <iframe src="https://www.youtube-nocookie.com/embed/Oi2yuvnki4s" title="Google Drive Client ID for rclone: Step-by-Step Setup in RcloneView" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0}} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
</div>

## Paso 1 — Encuentra los remotos que usan el ID de cliente compartido

1. Abre la pestaña **Remote**, haz clic en **Remote Manager** y luego en **Edit** en la tarjeta de un remoto de Google Drive.
2. Busca el aviso de que el remoto no tiene `client_id` y usa el ID de cliente compartido de rclone, con el enlace **How to create your own client ID**. **Add Google Drive** muestra el mismo aviso para un remoto nuevo.
3. Repite el proceso con cada remoto de Google Drive. En una terminal, que `rclone config show gdrive:` no muestre una línea `client_id` significa lo mismo.

Ya tienes tu lista. Un solo ID de cliente puede servir para todos los remotos, pero cada uno debe iniciar sesión de nuevo ([anuncio de rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)).

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Cuadro de diálogo Add Google Drive de RcloneView con el aviso de que el remoto usa el ID de cliente compartido de rclone, el enlace How to create your own client ID y el nombre de remoto Team Drive" class="img-large img-center" />

## Paso 2 — Crea un proyecto y activa la API de Google Drive

Los pasos 2–6 siguen nuestra guía [Usar tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

1. En la [consola de Google Cloud](https://console.cloud.google.com/), abre el selector de proyectos y crea uno: escribe un **Project name** como `rcloneview-client-id` y haz clic en **Create**.
2. Con ese proyecto seleccionado, busca **Google Drive API**, ábrela y haz clic en **Enable**.

Ahora deberías ver la API activada para el proyecto.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-enable-google-drive-api.png" alt="Página de detalles del producto Google Drive API con el botón Enable" class="img-large img-center" />

## Paso 3 — Configura la pantalla de consentimiento de OAuth

1. Ve a **APIs & Services** › **Credentials** (no a **Create credentials**). Haz clic en **Configure consent screen** y luego en **Get started**.
2. En **App Information**, escribe un **App name** como `rclone`, elige un **User support email** y haz clic en **Next**.
3. En **Audience**, selecciona **External** y haz clic en **Next**. Una cuenta de Google Workspace que se use solo dentro de su organización puede elegir **Internal** y omitir el paso 5.
4. En **Contact Information**, escribe tu correo y haz clic en **Next**. En **Finish**, marca **I agree to the Google API Services User Data Policy**, haz clic en **Continue** y luego en **Create**.

Ahora deberías ver el nombre de tu aplicación arriba a la izquierda de la consola.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-consent-audience-external.png" alt="Asistente de configuración del proyecto, paso Audience con las opciones Internal y External y External seleccionada" class="img-large img-center" />

## Paso 4 — Añade los tres ámbitos (scopes) de Google Drive

1. Haz clic en **Data Access** y luego en **Add or remove scopes**.
2. En **Manually add scopes**, pega los tres ámbitos siguientes, haz clic en **Add to table** y luego en **Update**.
3. Haz clic en **Save** al final de **Data Access**. Sin eso, los ámbitos no se guardan.

```
https://www.googleapis.com/auth/docs
https://www.googleapis.com/auth/drive
https://www.googleapis.com/auth/drive.metadata.readonly
```

Ahora deberías verlos en **Your sensitive scopes** y **Your restricted scopes**.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-data-access-manually-add-scopes.png" alt="Panel Update selected scopes con los tres ámbitos de Google Drive pegados en Manually add scopes" class="img-large img-center" />

## Paso 5 — Añádete como usuario de prueba y elige un estado de publicación

1. Haz clic en **Audience**. En **Test users**, haz clic en **+ Add users**.
2. Escribe el correo de cada cuenta cuyo Drive vayas a conectar y haz clic en **Save**.

Ahora deberías ver **Publishing status** **Testing** y tu dirección en la lista.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-audience-add-test-users.png" alt="Página Audience con Publishing status Testing, un botón Publish app en gris y el panel Add users con un usuario de prueba y el botón Save" class="img-large img-center" />

A diciembre de 2026, la página [Manage App Audience](https://support.google.com/cloud/answer/15549945) de Google describe los dos estados así:

| | Testing | In production |
|---|---|---|
| Quién puede iniciar sesión | Solo los usuarios de prueba de la lista (hasta 100) | Cualquier cuenta de Google |
| Duración del inicio de sesión | 7 días desde el consentimiento, token de actualización incluido | Sin caducidad de 7 días |
| Advertencia al iniciar sesión | Sí | Sí, hasta que Google verifique la aplicación |
| Requisitos | Un usuario de prueba | **Publish app**, una vez completada la página **Branding** |

**Publish app** sigue en gris hasta que **Branding** tenga una página de inicio de la aplicación, un enlace a la política de privacidad y un dominio autorizado. Empieza en **Testing**, que funciona de inmediato, y publica más tarde si iniciar sesión cada semana te molesta.

## Paso 6 — Crea el cliente Desktop app y guarda el secreto

1. Haz clic en **Clients** y crea un cliente. En **Create OAuth client ID**, establece **Application type** en **Desktop app**, deja el **Name** predeterminado y haz clic en **Create**.
2. En **OAuth client created**, copia el **Client ID** y el **Client secret**, o haz clic en **Download JSON**. Después haz clic en **OK**.

Ahora deberías tener ambos valores guardados fuera del navegador.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/gcp-oauth-client-created.png" alt="Cuadro de diálogo OAuth client created con el Client ID, el Client secret oculto, la advertencia de que el secreto no se puede volver a ver y los botones Download JSON y OK" class="img-large img-center" />

Copia los valores antes de hacer clic en **OK**: a diciembre de 2026, la página [Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) de Google dice que el secreto «will not be visible or accessible again». Si lo pierdes, añade un secreto nuevo al cliente o crea un cliente nuevo. La misma página indica que Google elimina los clientes que llevan seis meses sin usarse.

## Paso 7 — Introduce el ID de cliente en RcloneView

Para un remoto existente ([Edit Remote Settings](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager#edit-remote-settings)):

1. Haz clic en **Edit** en la tarjeta del remoto en **Remote Manager**.
2. Haz clic en **Show advanced options**.
3. Pega los valores en **client_id** y **client_secret** y haz clic en **Save**.

Para un remoto nuevo: **+ New Remote** › **Google Drive**, escribe un **Remote name**, haz clic en **Show advanced options**, pega ambos valores y haz clic en **Add Remote**.

Ahora deberías ver que el aviso desaparece cuando **client_id** tiene un valor.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Cuadro de diálogo Edit Google Drive con client_id y client_secret rellenados y sin el aviso del ID de cliente compartido" class="img-large img-center" />

## Paso 8 — Inicia sesión de nuevo en Google

Un token creado con el ID de cliente compartido no se conserva.

1. Tras **Save** (o **Add Remote**), tu navegador abre la página de inicio de sesión de Google.
2. Elige la cuenta de usuario de prueba del paso 5.
3. Google avisa de que no ha verificado la aplicación. Es la aplicación que creaste en el paso 3 ([Unverified apps](https://support.google.com/cloud/answer/7454865), a diciembre de 2026). Haz clic en **Advanced**, luego en **Go to rclone (unsafe)** (ahí aparece tu **App name**) y permite el acceso.
4. Cuando aparezca la página de éxito de rclone, cierra la pestaña.

Ahora deberías ver el remoto funcionando en RcloneView. En una terminal, `rclone config reconnect gdrive:` hace lo mismo ([documentación de rclone](https://rclone.org/commands/rclone_config_reconnect/)). ¿Sigue fallando? Añade un remoto nuevo de Google Drive con los mismos valores (paso 7) y elimina el antiguo. Si la página de inicio de sesión falla en un navegador, un usuario del foro [informó](https://forum.rclone.org/t/token-creation-replacement-failing-google-drive/54279) de que funcionó en otro.

## Comprueba que ha funcionado

1. Abre **Edit** en el remoto otra vez: el aviso ya no está.
2. Abre el remoto en un panel Explorer: se listan tus carpetas de Drive.
3. ¿El rclone de la terminal usa otro archivo de configuración? **Where are my remotes saved?** en Remote Manager muestra la ruta del `rclone.conf` de RcloneView. Con `--config` apuntando a ella, `rclone config show gdrive:` lista tu `client_id`.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-no-notice.png" alt="Cuadro de diálogo Edit Google Drive reabierto tras guardar, sin el aviso del ID de cliente compartido" class="img-large img-center" />

<RvCta title="Introduce tu ID de cliente en un formulario" subtitle="RcloneView señala los remotos de Google Drive que aún usan el ID de cliente compartido de rclone y recibe tu client_id y client_secret sin las preguntas de rclone config." bullets={["Aviso en los remotos sin client_id", "Se guarda en un archivo rclone.conf estándar", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Para ir más lejos

Una primera copia grande puede detenerse en el límite de subida de 750 GB al día de Google. Se cuenta por usuario, así que tu propio ID de cliente no lo aumenta (la página de [límites de uso](https://developers.google.com/workspace/drive/api/guides/limits) de Google lo indica para usuarios de Google Workspace, a diciembre de 2026). RcloneView detiene el trabajo con «Google Drive daily upload limit reached», y una ejecución posterior omite los archivos ya copiados. Job Scheduling (PLUS) puede repetirlo cada día: elige **Every day** en la programación **Simple**.

Para reproducir contenido multimedia, monta el remoto con el tipo **Media streaming** (montar es gratis); su ventana también señala los remotos que aún usan el ID de cliente compartido. **Auto mount** (PLUS) lo vuelve a montar al iniciar.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Ventana Mount de RcloneView en Windows con el tipo Media streaming seleccionado para Google Drive /Music, ubicación de montaje M: y un banner que indica que el remoto usa el ID de cliente compartido de rclone" class="img-large img-center" />

*Windows, antes de configurar el ID de cliente: el montaje recibe la letra de unidad M:. En macOS y Linux la ubicación de montaje es una carpeta, no una letra de unidad.*

## Cuando falla

Fuentes: la documentación de Google a diciembre de 2026 y los informes del foro enlazados.

| Síntoma | Causa | Solución |
|---|---|---|
| `redirect_uri_mismatch` en el navegador | El cliente no es de tipo **Desktop app**, por lo que no se permite la dirección de redirección local de rclone ([Google](https://developers.google.com/identity/protocols/oauth2/native-app)) | Crea un cliente **Desktop app** (paso 6) |
| `Error 403: access_denied`, "can only be accessed by developer-approved testers" ([informe](https://forum.rclone.org/t/google-api-client-will-not-authorize/33664)) | La aplicación está en **Testing** y la cuenta no es un usuario de prueba | Añade la cuenta en **Test users** (paso 5) |
| Funcionó una semana y ahora `invalid_grant` | Los inicios de sesión en **Testing** caducan a los 7 días | Inicia sesión de nuevo (`rclone config reconnect`, o vuelve a añadir el remoto como en el paso 8) o publica la aplicación (paso 5). Consulta [Corregir errores de token OAuth caducado](https://rcloneview.com/support/blog/fix-oauth-token-expired-cloud-sync-rcloneview) |
| `admin_policy_enforced`, o "app is not approved by Advanced Protection" ([informe](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005)) | Una política de administrador de Workspace, o Advanced Protection, que puede bloquear la mayoría de las aplicaciones que no son de Google ([Google](https://support.google.com/cloud/answer/15549945)) | Pide al administrador que permita la aplicación o usa otra cuenta |
| `403 User Rate Limit Exceeded`, o "Google Drive daily upload limit reached" | Dos límites distintos: solicitudes por usuario ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) o 750 GB/día de subidas | Reduce **Number of file transfers**; para las subidas, vuelve a ejecutar pasadas 24 horas. Consulta [Corregir errores 403 de Google Drive](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |

## Qué es gratis y qué requiere PLUS

- New Remote, Edit Remote y el aviso del ID de cliente compartido: gratis.
- **Where are my remotes saved?**: gratis.
- Montar, incluido **Media streaming**: gratis.
- Job Scheduling y Auto mount: PLUS.
- Import remotes from a file: PLUS, con prueba de 7 días.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Configura la copia o la sincronización para la que sirve este remoto: [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs) recorre el cuadro de diálogo del trabajo, incluido Dry Run.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: Making your own client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google: Manage App Audience](https://support.google.com/cloud/answer/15549945) · [Google: Manage OAuth Clients](https://support.google.com/cloud/answer/15549257) · [Google Drive API: Usage limits](https://developers.google.com/workspace/drive/api/guides/limits)

---

**Guías relacionadas:**

- [Usar tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Añadir y administrar almacenamientos remotos en RcloneView](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager)
- [Corregir errores 403 y límites de velocidad de Google Drive: guía práctica con RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Montar Google Drive como unidad local en Windows y macOS con RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)
- [Cómo hacer una copia de seguridad, migrar y administrar tu configuración de Rclone con RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)

<CloudSupportGrid />
