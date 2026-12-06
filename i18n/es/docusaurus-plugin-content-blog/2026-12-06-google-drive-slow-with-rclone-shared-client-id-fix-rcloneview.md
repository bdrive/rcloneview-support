---
slug: google-drive-slow-with-rclone-shared-client-id-fix-rcloneview
title: "¿Google Drive lento o con error 403 en rclone? Probablemente sea tu Client ID — solución para Plex y Jellyfin"
authors:
  - tayson
description: "¿Google Drive lento o con 403 en rclone con Plex o Jellyfin? Distingue las dos causas del 403, configura tu propio client ID en RcloneView y vuelve a montar para streaming."
keywords:
  - "Google Drive lento o 403 con rclone"
  - rclone client ID compartido lento
  - rclone Google Drive 403 rateLimitExceeded
  - userRateLimitExceeded subida Google Drive
  - Plex Google Drive montaje rclone lento
  - Jellyfin Google Drive rclone 403
  - rclone client_id propio Google Drive
  - RcloneView montaje Media streaming
  - Google Drive límite de subida de 750 GB diarios
  - RcloneView client ID de Google Drive
tags:
  - RcloneView
  - google-drive
  - plex
  - mount
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Google Drive lento o con error 403 en rclone? Probablemente sea tu Client ID — solución para Plex y Jellyfin

:::tip[Respuesta rápida]

- Si los listados de carpetas van muy lentos o fallan con 403 mientras Plex o Jellyfin escanean un Google Drive montado, es casi seguro que el remoto usa el client ID compartido de rclone. Ponle tu propio `client_id` y `client_secret`, vuelve a iniciar sesión y vuelve a montar.
- 5 pasos, sin terminal: uno en la consola de Google Cloud y cuatro en RcloneView 1.7 o posterior.
- Un 403 que solo aparece durante subidas grandes (`userRateLimitExceeded`, o el límite de 750 GB al día) es otro límite; tu propio client ID no lo elimina.
- El aviso del client ID, Edit Remote y el montaje (incluido **Media streaming**) son gratuitos. Auto mount (PLUS) vuelve a montar la unidad después de un reinicio.

:::

Tu biblioteca de películas está en Google Drive, montada con rclone para que Plex o Jellyfin puedan leerla. Últimamente un escaneo de la biblioteca tarda una eternidad, los pósteres cargan uno a uno y el registro del servidor muestra errores 403. Antes de ajustar la caché, comprueba con qué client ID inicia sesión ese remoto.

<!-- truncate -->

## Antes de empezar

- RcloneView 1.7 o posterior en Windows, macOS o Linux, con tu remoto de Google Drive ya añadido.
- Una cuenta de Google para la consola de Google Cloud. No necesita ser la propietaria del Drive.
- Detén el escaneo de Plex o Jellyfin mientras trabajas: el remoto tiene que volver a iniciar sesión en Google, y volverás a montar la biblioteca en el paso 5.
- Los montajes en Windows necesitan WinFsp; en Linux, FUSE (se recomienda fuse3).

## Paso 1 — Averigua qué 403 tienes

Google Drive devuelve 403 para dos límites distintos. La [referencia de errores](https://developers.google.com/workspace/drive/api/guides/handle-errors) de Google (a diciembre de 2026) los distingue: `rateLimitExceeded` significa que se alcanzó el límite de frecuencia del *proyecto*, y `userRateLimitExceeded` que se alcanzó un límite *por usuario*.

| Cuándo ocurre | Causa probable | ¿Lo arregla tu propio client ID? |
|---|---|---|
| Al conectar, listar carpetas, escanear la biblioteca, abrir el montaje | El remoto usa el client ID compartido de rclone, así que la cuota de ese "proyecto" la comparten todos los usuarios de rclone que dejaron `client_id` vacío | Sí |
| Al subir un lote grande de medios nuevos | `userRateLimitExceeded`, o el límite de subida de 750 GB al día de tu cuenta | No — espera y vuelve a ejecutar |

Para comprobar el remoto:

1. En la pestaña **Remote**, haz clic en **Remote Manager** y luego en **Edit** en la tarjeta del remoto de Google Drive.
2. Mira la parte superior del cuadro de diálogo. Un aviso indica que el remoto usa el client ID compartido de rclone, que puede ser lento o devolver 403, con el enlace **How to create your own client ID**.

Ahora ya sabes en qué caso estás. Aviso presente y problemas durante los escaneos: continúa con el paso 2. Sin aviso y errores solo al subir: salta a "Cuando falla".

El mismo aviso aparece en el cuadro de diálogo **Add Google Drive** cuando creas un remoto de Google Drive sin client ID:

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-02.png" alt="Cuadro de diálogo Add Google Drive de RcloneView en Windows con el aviso de que el remoto usa el client ID compartido de rclone, el enlace How to create your own client ID y el nombre de remoto Team Drive" class="img-large img-center" />

Por qué importa ahora: la [documentación](https://rclone.org/drive/#making-your-own-client-id) de rclone indica que el client ID compartido se va a retirar, y el 26 de noviembre de 2026 el autor de rclone [informó en el foro de rclone](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google, en su lugar, lo limitará fuertemente a partir del 1 de abril de 2027. Un servidor multimedia que escanea miles de carpetas lo notará primero.

## Paso 2 — Crea un client ID en la consola de Google Cloud

El recorrido completo con capturas está en nuestra guía [Usar tu propio Client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id). La versión corta, con las etiquetas de la consola a diciembre de 2026:

1. En la [consola de Google Cloud](https://console.cloud.google.com/), crea un proyecto y habilita la **Google Drive API**.
2. En **APIs & Services** › **Credentials**, haz clic en **Configure consent screen** y luego en **Get started**. Escribe un **App name**, elige **External** en **Audience** y haz clic en **Create**.
3. En **Data Access**, haz clic en **Add or remove scopes** y añade `https://www.googleapis.com/auth/docs`, `https://www.googleapis.com/auth/drive` y `https://www.googleapis.com/auth/drive.metadata.readonly`. Haz clic en **Save**.
4. En **Audience**, añade la cuenta de Google propietaria del Drive como usuario de prueba.
5. En **Clients**, crea un cliente con el **Application type** **Desktop app**. Copia el **Client ID** y el **Client secret** antes de hacer clic en **OK**: el secreto no se puede volver a ver.

Ahora deberías tener ambos valores guardados en un lugar privado.

Un servidor multimedia funciona sin supervisión, así que fíjate en el estado de publicación. La [documentación de rclone](https://rclone.org/drive/#making-your-own-client-id) indica (a diciembre de 2026) que en una app que se deja en **Testing** los permisos de inicio de sesión caducan al cabo de una semana. Para un servidor que debe seguir leyendo durante meses, publica la app o prevé volver a iniciar sesión cada semana.

## Paso 3 — Pega el client ID en el remoto

1. Abre **Remote Manager** y vuelve a hacer clic en **Edit** en el remoto.
2. Haz clic en **Show advanced options**.
3. Pega el client ID en **client_id** y el secreto en **client_secret**.
4. Haz clic en **Save**.

El aviso del client ID compartido desaparece en cuanto **client_id** tiene un valor. RcloneView escribe ambos valores en tu `rclone.conf`, así que una línea de comandos de rclone que use el mismo archivo de configuración también los aprovecha.

<img src="/support/images/en/howto/remote-storage-connection-settings/google-drive-own-client-id/rcloneview-edit-remote-client-id-entered.png" alt="Cuadro de diálogo Edit Google Drive con client_id y client_secret rellenados y sin el aviso del client ID compartido" class="img-large img-center" />

## Paso 4 — Vuelve a iniciar sesión en Google

Un token emitido para el client ID compartido no funciona con el tuyo.

1. Después de **Save**, tu navegador abre la página de inicio de sesión de Google. Elige la cuenta que añadiste como usuario de prueba.
2. Google advierte que no ha verificado la app; es la app que creaste en el paso 2. Haz clic en **Advanced**, luego en el enlace para continuar a tu app, y permite el acceso.
3. Cierra la pestaña cuando aparezca la página de éxito de rclone.

Ahora deberías poder abrir el remoto en un panel del Explorer y ver las carpetas de tu biblioteca. Si el remoto antiguo sigue fallando, haz clic en **+ New Remote** en la pestaña **Remote**, elige **Google Drive** en la lista de proveedores, escribe un **Remote name**, abre **Show advanced options**, pega los mismos dos valores y haz clic en **Add Remote**. Después elimina el remoto antiguo.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Cuadro de diálogo New Remote de RcloneView en Windows con la lista de proveedores y sus pestañas de categorías" class="img-large img-center" />

## Paso 5 — Vuelve a montar la biblioteca para streaming

1. En la pestaña **Remote**, haz clic en **Mount Manager**. Si hay un montaje antiguo de este remoto en marcha, desmóntalo primero.
2. Haz clic en **New mount** y elige el remoto y la carpeta de la biblioteca (por ejemplo `/Movies`) con **Browse**.
3. Elige la tarjeta **Media streaming** en lugar de **Standard**. Rellena los valores de caché y lectura anticipada para Plex, Jellyfin y reproductores de vídeo, monta en solo lectura y dimensiona la caché máxima según tu espacio libre en disco.
4. Revisa **Mount location**: una letra de unidad en Windows, una carpeta en macOS y Linux.
5. Haz clic en **Save and mount**.

Ahora deberías ver el montaje como **Mounted** en Mount Manager con la etiqueta "Media streaming". Apunta tu biblioteca de Plex o Jellyfin a esa letra de unidad o carpeta.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Ventana Mount de RcloneView en Windows con el tipo Media streaming seleccionado para Google Drive /Music, ubicación de montaje unidad M: y el aviso del client ID compartido aún visible porque el remoto todavía no tenía client_id" class="img-large img-center" />

*Captura de Windows, tomada antes de configurar el client ID: el montaje recibe la letra de unidad M:. En macOS y Linux la ubicación de montaje es una carpeta, no una letra de unidad, y macOS siempre usa nfsmount para Media streaming.*

## Comprueba que funcionó

1. Vuelve a abrir **Edit** en el remoto: no hay aviso de client ID compartido.
2. Abre el montaje en tu explorador de archivos y recorre algunas carpetas.
3. Inicia un escaneo de la biblioteca. Observa Mount Manager: la fila debería seguir en **Mounted**. Un estado **Error** muestra el motivo de rclone con un botón **Remount**.

<RvCta title="Arregla el client ID y luego haz streaming" subtitle="RcloneView muestra qué remotos de Google Drive siguen usando el client ID compartido de rclone y monta el remoto corregido con valores de caché listos para streaming." bullets={["Aviso en remotos con client_id vacío", "Tipo de montaje Media streaming, gratis", "Auto mount al iniciar (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

Un servidor multimedia se reinicia, y Plex encuentra una carpeta vacía si la unidad no ha vuelto. **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días) vuelve a montar la biblioteca cuando se inicia RcloneView; actívalo en la configuración del montaje, y Mount Manager marca como **Disconnected** un montaje que debería estar activo y no lo está.

Si además copias descargas nuevas a Drive de forma periódica, Batch Jobs (PLUS, con su propia prueba de 7 días) incluye una plantilla "Media server automation (Plex/Jellyfin)".

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| `403 User Rate Limit Exceeded` al subir | Un límite por usuario ([Google](https://developers.google.com/workspace/drive/api/guides/handle-errors)) | Reduce **Number of file transfers** en los Advanced Settings del trabajo y vuelve a ejecutarlo más tarde. Consulta [Corregir errores 403 de Google Drive](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview) |
| "Google Drive daily upload limit reached" | 750 GB al día por usuario ([Google](https://developers.google.com/workspace/drive/api/guides/limits), indicado para usuarios de Workspace) | Vuelve a ejecutar pasadas 24 horas; RcloneView omite los archivos ya copiados |
| Funcionó una semana y luego errores de inicio de sesión | App en **Testing**: los permisos caducan a la semana | Vuelve a iniciar sesión o publica la app |
| `redirect_uri_mismatch` en el navegador | El cliente no es un cliente **Desktop app** | Consulta [Corregir redirect_uri_mismatch](https://rcloneview.com/support/blog/google-access-blocked-app-request-is-invalid-redirect-uri-rcloneview) |
| La reproducción se entrecorta y el disco de caché se llena | Caché demasiado grande para el disco | Consulta [Corregir errores de disco lleno de la caché VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview) |

## Preguntas frecuentes

**¿Puedo usar un client ID para varios remotos?** Sí. Cada remoto debe volver a iniciar sesión con él.

**¿Por qué no simplemente más caché?** La caché ayuda a leer archivos que ya abriste. Un escaneo lista carpetas a través de la API, y esas solicitudes cuentan contra la cuota del client ID.

**¿Media streaming permite que Plex escriba archivos?** No. Monta en solo lectura. Usa un montaje **Standard** o un trabajo de copia para las subidas.

## Qué es gratis y qué necesita PLUS

- Aviso del client ID compartido, New Remote y Edit Remote: gratis.
- Montaje, incluido el tipo **Media streaming**, y Mount Manager: gratis.
- Auto mount: PLUS.
- Batch Jobs: PLUS, con prueba de 7 días.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con el client ID configurado y la biblioteca montada, ajusta la reproducción: [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive) cubre Mount Manager y el menú de la bandeja.

¿Quieres la misma biblioteca en tu teléfono? RcloneView Mobile explora y transfiere entre 68 nubes gratis, y añade streaming, sincronización, copia de seguridad de fotos y liberar espacio con PLUS: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Consulta [RcloneView Mobile: copia de seguridad, streaming y sincronización con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone: Crear tu propio client_id](https://rclone.org/drive/#making-your-own-client-id) · [Google Drive API: Resolver errores](https://developers.google.com/workspace/drive/api/guides/handle-errors) · [Google Drive API: Límites de uso](https://developers.google.com/workspace/drive/api/guides/limits) · [Foro de rclone: anuncio sobre el client ID](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guías relacionadas:**

- [Usar tu propio Client ID de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)
- [Crea tu propio client ID de Google Drive para rclone — paso a paso](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)
- [Corregir el búfer de Plex con RcloneView](https://rcloneview.com/support/blog/plex-buffering-fix-rcloneview)
- [Corregir errores de disco lleno de la caché VFS](https://rcloneview.com/support/blog/fix-vfs-cache-disk-full-errors-rcloneview)

<CloudSupportGrid />
