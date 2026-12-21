---
slug: you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview
title: "\"You are already syncing a personal OneDrive on this computer\" — abre un segundo OneDrive personal de todos modos"
authors:
  - jay
description: "Soluciona \"You are already syncing a personal OneDrive on this computer\": añade el segundo OneDrive personal a RcloneView como su propio remoto y móntalo como unidad."
keywords:
  - '"You are already syncing a personal OneDrive on this computer" - abre un segundo OneDrive personal de todos modos'
  - dos cuentas personales de OneDrive en un PC
  - segunda cuenta personal de OneDrive Windows
  - OneDrive solo una cuenta personal
  - montar el segundo OneDrive como letra de unidad
  - abrir dos cuentas de OneDrive a la vez
  - rclone OneDrive montar Windows
  - RcloneView OneDrive montar
  - varias cuentas Microsoft OneDrive escritorio
tags:
  - RcloneView
  - onedrive
  - troubleshooting
  - mount
  - windows
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "You are already syncing a personal OneDrive on this computer" — abre un segundo OneDrive personal de todos modos

:::tip[Respuesta rápida]

- La app de OneDrive acepta una sola cuenta personal de Microsoft por usuario. Déjala como está, añade la segunda cuenta personal a RcloneView como su propio remoto de OneDrive y móntala en otra letra de unidad.
- Dos partes, unos diez clics: un inicio de sesión en el navegador para la segunda cuenta y luego un montaje. Necesitas la contraseña de la segunda cuenta y una letra de unidad libre. Sin terminal.
- Añadir el remoto y montarlo a mano es Free. Volver a montarlo solo cada vez que se inicia la app es Auto mount (PLUS).

:::

Tienes dos cuentas personales de Microsoft: quizá una antigua dirección de Hotmail con años de fotos familiares y la cuenta de Outlook.com que usas ahora. La app de OneDrive ya usa una de ellas. Cuando intentas añadir la segunda, OneDrive te detiene con "You are already syncing a personal OneDrive on this computer", y cambiar de cuenta significa desvincular la primera.

<!-- truncate -->

## Qué significa "You are already syncing a personal OneDrive on this computer"

El mensaje aparece en la app de escritorio de OneDrive cuando abres **Settings** > **Account** > **Add an account** e inicias sesión con una segunda cuenta personal de Microsoft. No hay nada roto. A diciembre de 2026, la página de Microsoft [agregar una cuenta](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) dice que puedes tener varias cuentas profesionales o educativas, "pero solo una cuenta personal de OneDrive", tanto en Windows como en Mac.

RcloneView no cambia la app de OneDrive ni ese límite. Se comunica con OneDrive mediante el backend de OneDrive propio de rclone, así que cada cuenta que añades se convierte en un remoto independiente con su propio inicio de sesión. Dos cuentas personales son dos remotos, uno al lado del otro, y cada uno puede montarse como su propia unidad.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| La app de OneDrive ya tiene una cuenta personal | OneDrive **Settings** > **Account** muestra una cuenta personal | Consérvala. Añade la segunda cuenta a RcloneView y móntala (pasos abajo) |
| Necesitas ambas cuentas en el Explorador de archivos a la vez | Cambias de usuario de Windows o de pestaña del navegador todo el día | Monta la segunda cuenta en su propia letra de unidad, como `O:` |
| Necesitas los archivos de la segunda cuenta sin conexión | Trabajas en un portátil lejos de internet | Un montaje obtiene los archivos bajo demanda. En su lugar, copia las carpetas que necesitas a una carpeta local con un trabajo Sync (ver FAQ) |
| Solo abres la segunda cuenta de vez en cuando | Unas pocas descargas al mes | onedrive.com en una ventana privada del navegador es suficiente; no hace falta configurar nada |

## Soluciónalo paso a paso

Estos pasos siguen nuestras guías [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) y [Mount Cloud Storage as a Local Drive](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive). Necesitas RcloneView 1.7 o posterior en Windows, macOS o Linux; las capturas son de Windows.

### Paso 1 — Cierra la sesión de la primera cuenta en el navegador

1. Abre tu navegador predeterminado y ve a onedrive.com.
2. Si muestra la cuenta que ya usa la app de OneDrive, cierra la sesión.

Ahora deberías ver la página de inicio de sesión de Microsoft sin ninguna cuenta rellenada. Esto importa porque RcloneView abre el inicio de sesión en tu navegador predeterminado, y un navegador que sigue con la sesión iniciada puede continuar sin más con la primera cuenta.

### Paso 2 — Añade la segunda cuenta personal como nuevo remoto

1. En RcloneView, abre la pestaña **Remote** y haz clic en **New Remote**.
2. Elige **Microsoft OneDrive** en la lista de proveedores. La pestaña **personal** acota la lista.

<img src="/support/images/en/captures/windows/new-remote-gdrive-client-id-win-dark-01.png" alt="Lista de proveedores de New Remote de RcloneView en Windows con las pestañas de categoría all, personal, s3_compatible, servers, virtual y business" class="img-large img-center" />

3. En **Remote name**, escribe un nombre que distinga las cuentas, por ejemplo `OneDrive-Family`. Deja **Show advanced options** cerrado.
4. Haz clic en **Add Remote**. Tu navegador abre la página de inicio de sesión de Microsoft.
5. Inicia sesión con la **segunda** cuenta personal y acepta los permisos.

Ahora deberías ver `OneDrive-Family` abierto en un panel del explorador de RcloneView, con las carpetas de la segunda cuenta. La primera cuenta en la app de OneDrive no se toca.

### Paso 3 — Monta la segunda cuenta en una letra de unidad libre

1. En el panel `OneDrive-Family`, abre la carpeta que quieres como nivel superior de la unidad, o quédate en la raíz para toda la cuenta.
2. Haz clic en el icono **Mount folder** de la barra de herramientas del panel. Se abre la ventana de montaje con la ruta del remoto rellenada.
3. Elige la tarjeta **Standard** ("For opening and saving files, such as documents and photos").
4. Abre **Mount location** y elige una letra que no esté en uso, por ejemplo `O:`. Las letras ya ocupadas por discos locales y otros montajes aparecen marcadas en la lista.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-02.png" alt="Desplegable Mount location en Windows con letras de unidad, C: y D: como unidades locales y M: ya usada por un montaje de Google Drive" class="img-large img-center" />

5. En **Volume name**, escribe `OneDrive Family` para que el Explorador de archivos muestre una etiqueta legible.
6. Haz clic en **Save and mount**.

Ahora deberías ver `O:` en el Explorador de archivos junto a tu carpeta de OneDrive habitual. En macOS y Linux, **Mount location** es una ruta de carpeta en lugar de una letra; usa **Browse** para elegir una carpeta vacía.

Deja **Cache mode** en su valor predeterminado, `writes`. Los archivos que abres se obtienen de la nube bajo demanda, y los que guardas se escriben primero en una caché local y luego se suben.

## Confirma que está resuelto

1. Abre la pestaña **Remote** y haz clic en **Mount Manager**.
2. Busca la fila de `OneDrive-Family`. Su **Status** debería indicar **Mounted** y **Mount point** debería mostrar `O:`.

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager en Windows con dos filas en estado Mounted: Google Drive:/Music en M: con la etiqueta Media streaming y Home NAS:/Family Photos en P:" class="img-large img-center" />

La captura muestra otros dos remotos; tu lista muestra `OneDrive-Family` en `O:`.

3. Abre `O:` en el Explorador de archivos y abre una foto o un documento. Debería abrirse tras una breve descarga.
4. Guarda un pequeño archivo de prueba en `O:` y luego revisa onedrive.com con la sesión iniciada en la segunda cuenta. El archivo debería aparecer allí.

Ambas cuentas personales están ahora abiertas en el mismo equipo: la primera en la app de OneDrive y la segunda como `O:`.

<RvCta title="Dos OneDrive personales en un PC" subtitle="Añade cada cuenta de Microsoft como su propio remoto en RcloneView y monta la segunda en una letra de unidad, sin tocar la app de OneDrive." bullets={["Inicio de sesión de OneDrive en tu navegador", "Montaje manual en cualquier letra libre", "Auto mount al iniciar (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Evítalo la próxima vez

Un montaje manual desaparece tras reiniciar hasta que lo vuelves a montar desde **Mount Manager** o el icono de la bandeja. Para que `O:` vuelva solo, activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días) para este montaje:

1. En **Mount Manager**, abre el menú ⋯ de la fila `OneDrive-Family` y elige **Edit**.
2. Activa **Auto mount** y haz clic en **Save**.

Ahora deberías ver la fila marcada en la columna **Auto**. Si RcloneView se inicia y falta el montaje, Mount Manager lo marca como **Disconnected** ("Auto mount is on, but this is not mounted") para que lo detectes. Activa **Launch at login** en la configuración general para que la app, y el montaje con ella, se inicie cuando entras en Windows.

## FAQ

**¿Esto sincroniza los archivos de la segunda cuenta con mi PC como la app de OneDrive?** No. Un montaje no es una sincronización sin conexión: los archivos se quedan en la nube y se descargan cuando los abres. Para una copia sin conexión de algunas carpetas, crea un trabajo Sync unidireccional (Free) de `OneDrive-Family` a una carpeta local. Ejecutar ese trabajo según un horario es Job Scheduling (PLUS).

**¿Puedo añadir una tercera o cuarta cuenta personal?** Sí. Cada cuenta es un remoto más con su propio nombre y letra de unidad.

**¿Puedo copiar archivos entre las dos cuentas?** Sí. Abre ambos remotos en dos paneles y arrastra los archivos de uno a otro, o crea un trabajo Copy.

## ¿Sigue sin funcionar?

Si el inicio de sesión o el montaje fallan, recopila un registro:

1. Abre **Settings** > **Embedded Rclone** y marca **Enable rclone Logging**.
2. Pon **Log level** en **DEBUG** y haz clic en **Restart Embedded Rclone**.
3. Repite el paso que falló.
4. Haz clic en **Open log folder** y envía el archivo de registro más reciente a rcloneview@bdrive.com, o publica las líneas de error en el [foro de RcloneView](https://forum.rcloneview.com).

## Qué es gratis y qué necesita PLUS

- New Remote con inicio de sesión de OneDrive en el navegador: Free.
- Montaje manual, Mount Manager y el menú de montaje de la bandeja: Free.
- Trabajos Sync unidireccionales y Copy, ejecutados a mano: Free.
- Auto mount al iniciar: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con ambas cuentas abiertas, puedes mover archivos de una a otra carpeta por carpeta. [Remote Manager](https://rcloneview.com/support/howto/rcloneview-basic/remote-manager) muestra cómo renombrar o editar los remotos más adelante.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Soporte de Microsoft: cómo agregar una cuenta en Microsoft OneDrive](https://support.microsoft.com/en-gb/topic/6b5e7a12-2d19-4438-89f4-bc8f4ba74d23) · [Backend de OneDrive de rclone](https://rclone.org/onedrive/)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [Mover archivos de la cuenta de trabajo de OneDrive a tu OneDrive personal](https://rcloneview.com/support/blog/move-onedrive-work-account-files-to-personal-onedrive-rcloneview)
- [Solucionar que Auto mount no funcione al iniciar](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Que un Google Drive montado se sienta como Drive for Desktop: ajustes de caché](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview)

<CloudSupportGrid />
