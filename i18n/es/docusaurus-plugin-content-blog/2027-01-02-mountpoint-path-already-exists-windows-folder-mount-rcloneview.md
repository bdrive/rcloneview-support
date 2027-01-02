---
slug: mountpoint-path-already-exists-windows-folder-mount-rcloneview
title: "\"mountpoint path already exists\" al montar en una carpeta en Windows — Solución"
authors:
  - steve
description: "Soluciona \"mountpoint path already exists\" en Windows: la carpeta de montaje no debe existir todavía. Averigua qué hay ahí, quítalo sin riesgos y vuelve a montar en RcloneView."
keywords:
  - '"mountpoint path already exists" al montar en una carpeta en Windows'
  - mountpoint path already exists
  - rclone mount en una carpeta Windows
  - failed to mount FUSE fs Windows
  - WinFsp mount point in use
  - montar OneDrive en una carpeta
  - montar Dropbox en una carpeta Windows
  - rclone mount carpeta en la unidad C
  - RcloneView Mount to local path
tags:
  - RcloneView
  - windows
  - mount
  - troubleshooting
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "mountpoint path already exists" al montar en una carpeta en Windows — Solución

:::tip[Respuesta rápida]

- En Windows, la carpeta en la que montas **no** debe existir. Crea la carpeta superior (`C:\Clouds`), no crees la última carpeta (`C:\Clouds\OneDrive`) y vuelve a montar.
- Cuatro pasos y dos comandos cortos. Si la carpeta contiene archivos, elige otro nombre en lugar de borrarla. Nunca borres la carpeta que sincroniza tu aplicación de OneDrive o Dropbox.
- Montar a mano y Mount Manager son gratis. Montar al iniciar es Auto mount (PLUS).

:::

Quieres que OneDrive o Dropbox se abra en una ruta como `C:\Clouds\OneDrive` en vez de ocupar otra letra de unidad. Así que hiciste lo más lógico y creaste antes la carpeta. Entonces el montaje se niega a arrancar, y la carpeta de la que se queja está vacía.

<!-- truncate -->

## Qué significa "mountpoint path already exists"

La línea completa es así, con tu propia ruta al final:

```text
Fatal error: failed to mount FUSE fs: mountpoint path already exists: C:\tmp\mount
```

Puede aparecer tras ejecutar `rclone mount` en un terminal, o en el **Mount Manager** de RcloneView, donde un montaje fallido pasa al estado **Error** y muestra el motivo que da rclone.

Windows y Linux funcionan aquí al revés. En Linux y macOS, rclone monta sobre una carpeta vacía que ya existe. En Windows, la ruta tiene que ser "un subdirectorio inexistente de un directorio superior o una unidad existente" ([documentación de rclone mount](https://rclone.org/commands/rclone_mount/), a fecha de enero de 2027). El propio montaje crea la última carpeta. Si ya hay algo con ese nombre, aunque sea una carpeta vacía, rclone se detiene.

Por eso tampoco sirve de nada que la carpeta esté vacía. En el [hilo del foro de rclone](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812) sobre este mensaje, la carpeta del usuario no tenía datos y no había ningún otro rclone en marcha. El consejo fue borrar la carpeta y volver a ejecutar el montaje.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| Creaste tú la carpeta de montaje | Aparece como `<DIR>` y está vacía | Quita la carpeta vacía (paso 3) |
| La carpeta tiene archivos | Aparece como `<DIR>` y tiene contenido | No la toques y monta con otro nombre (paso 4) |
| La ruta es tu carpeta de sincronización de OneDrive o Dropbox | Es la carpeta que usa tu aplicación de sincronización, como `C:\Users\you\OneDrive` | Elige otra ruta. No borres esta |
| Otro montaje usa la ruta | Aparece como `<JUNCTION>` | Desmonta el otro (paso 2) |
| Un script o programa vuelve a crear la carpeta | Reaparece después de quitarla | Elimina la línea `mkdir` del script o usa otra ruta |

## Soluciónalo paso a paso

Los ejemplos usan `C:\Clouds` como carpeta superior y `C:\Clouds\OneDrive` como ruta de montaje. Sustituye ambas por las tuyas.

### Paso 1 — Mira qué hay en la ruta

1. Abre el menú Inicio, escribe `cmd` y abre **Command Prompt** (Símbolo del sistema).
2. Muestra el contenido de la carpeta superior, incluidos los elementos ocultos:

```bat
dir /a "C:\Clouds"
```

Ahora deberías ver una de estas tres cosas junto a `OneDrive`:

- `<DIR>`: hay una carpeta normal en medio. Ve al paso 3.
- `<JUNCTION>`: un enlace, que es como aparece una carpeta montada en un [listado publicado en el foro](https://forum.rclone.org/t/fatal-error-failed-to-mount-fuse-fs-mountpoint-path-already-exists/46812). Ve al paso 2.
- Ninguna línea `OneDrive`: la ruta está libre. Ve al paso 4.

Si Windows no encuentra ni siquiera `C:\Clouds`, créala. La carpeta superior tiene que existir.

### Paso 2 — Libera un montaje que todavía usa la carpeta

1. En RcloneView, abre la pestaña **Remote** y haz clic en **Mount Manager**.
2. Busca la misma ruta en la columna **Mount point**. Si la fila indica **Mounted**, cierra los archivos que tengas abiertos desde ahí y haz clic en **Unmount**.
3. Si iniciaste un montaje con `rclone mount` en un terminal, ve a esa ventana y pulsa `Ctrl+C`.
4. Vuelve a ejecutar el comando `dir` del paso 1.

Ahora no deberías ver ninguna línea `OneDrive`. Si queda un `<DIR>` normal, continúa con el paso 3.

No finalices todos los `rclone.exe` que encuentres en el Administrador de tareas. RcloneView ejecuta su propio rclone, y detenerlo corta tus demás montajes y transferencias.

### Paso 3 — Quita la carpeta vacía

**Detente si esta es la carpeta que sincroniza tu aplicación de OneDrive o Dropbox.** Si borras ahí un archivo que solo está en línea, también se borra de la nube y de tus demás dispositivos ([Microsoft](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows), [Dropbox](https://help.dropbox.com/sync/make-files-online-only)). Ve al paso 4 y usa otra ruta.

Si no es así, en **Command Prompt**:

```bat
rmdir "C:\Clouds\OneDrive"
```

Escríbelo exactamente así, sin `/s`. Un `rmdir` normal se niega a borrar una carpeta con archivos y responde `The directory is not empty` ([Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir)). Por eso aquí es mejor opción que la tecla Supr. Con `/s` borraría también el contenido.

Ahora no deberías recibir ningún mensaje y la carpeta habrá desaparecido. Si ves "not empty", conserva la carpeta y usa otro nombre en el paso siguiente.

### Paso 4 — Monta en una ruta que aún no existe

1. En **Mount Manager**, abre el menú **⋯** de la fila fallida y haz clic en **Edit**. Si es tu primer montaje, haz clic en **New mount**.
2. Elige **Standard**. Después selecciona el **Remote** y, si solo quieres una de sus carpetas, un **Remote path**.
3. En **Mount location**, marca **Mount to local path** y escribe la ruta completa, por ejemplo `C:\Clouds\OneDrive`. No crees esa última carpeta.

<img src="/support/images/en/captures/windows/mount-media-streaming-win-dark-01.png" alt="Ventana Mount de RcloneView en Windows, sección Basic, con Remote, Remote path, Mount location en la unidad M: y a su lado la casilla Mount to local path sin marcar" class="img-large img-center" />

*La captura muestra un montaje Media streaming en la letra de unidad M:. Para montar en una carpeta, marca **Mount to local path** junto a la letra de unidad.*

4. Deja **Network drive** desactivado. rclone admite el modo de unidad de red con una letra de unidad, no con una ruta de carpeta ([documentación de rclone](https://rclone.org/commands/rclone_mount/)).
5. Haz clic en **Save and mount**.

Ahora deberías ver que la fila cambia a **Mounted**. Los demás campos se explican en [Montar el almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

**¿No necesitas una ruta de carpeta?** Deja **Mount to local path** sin marcar y **Mount location** en `Auto`. Obtendrás una letra de unidad libre y este error no podrá deberse a una carpeta. Si lo que choca son las propias letras, consulta [Solucionar conflictos de letras de unidad al montar](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview).

## Confirma que está solucionado

1. En **Mount Manager**, **Status** es **Mounted**, **Mount point** muestra la ruta de tu carpeta y la línea inferior termina en "0 need attention".

<img src="/support/images/en/captures/windows/mount-manager-win-dark-01.png" alt="Mount Manager de RcloneView en Windows con dos filas en estado Mounted, las columnas Source, Mount point, Method y Auto, y el resumen 2 mounts, 2 mounted, 0 need attention" class="img-large img-center" />

*Estos dos montajes usan letras de unidad. Con un montaje en carpeta, la columna **Mount point** muestra la ruta.*

2. Abre el menú **⋯** y haz clic en **Open folder**. El Explorador de archivos muestra tus archivos de OneDrive o Dropbox.
3. Desmonta y monta una vez más. Si el segundo intento también funciona, nada está volviendo a crear la carpeta a tus espaldas.

<RvCta title="Monta OneDrive o Dropbox en una carpeta" subtitle="RcloneView te permite escribir la ruta de la carpeta en un formulario, y Mount Manager muestra el motivo que da rclone cuando falla un montaje." bullets={["Ruta de carpeta o letra de unidad", "Motivo del error y botón Remount", "Auto mount al iniciar (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Si aparece otro mensaje

| Mensaje o síntoma | Causa | Solución |
|---|---|---|
| `Cannot create WinFsp-FUSE file system: mount point in use` | El mismo problema, notificado con una [versión anterior de rclone](https://forum.rclone.org/t/windows-rclone-mount-refuses-pathname-mount-point-winfsp-issue/15264) | Sigue los pasos 1 a 4 |
| `--allow-non-empty flag does nothing on Windows` | La opción se copió de una guía para Linux. [No es compatible con Windows](https://rclone.org/commands/rclone_mount/) | Quítala. No puede hacer que rclone use una carpeta existente |
| El montaje falla aunque la última carpeta ya no está | Falta la carpeta superior o su unidad | Crea la carpeta superior o vuelve a conectar la unidad |
| **Sign-in failed** | Se rechazó la contraseña de un remoto SFTP, FTP, WebDAV o SMB | Haz clic en **Edit Remote**, corrígela y luego en **Retry** |

## Evítalo la próxima vez

- **Ten una sola carpeta superior para los montajes.** Crea `C:\Clouds` una vez y no crees nunca nada dentro a mano.
- **Da a cada montaje su propio nombre**, como `C:\Clouds\OneDrive` y `C:\Clouds\Dropbox`. Dos montajes no pueden compartir una ruta.
- **Evita las carpetas de sincronización.** Si tienes instalada la aplicación de OneDrive o Dropbox, no montes dentro de la carpeta que gestiona.
- **Deja que RcloneView inicie el montaje.** Los archivos por lotes que ejecutan `mkdir` antes de `rclone mount` hacen que este error vuelva en cada inicio de sesión. Edita el montaje y activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días); después activa **Launch at login** en los ajustes **General**.

## ¿Sigue sin funcionar?

1. Ve a Settings → **Embedded Rclone** y marca **Enable rclone Logging**.
2. Pon **Log level** en **DEBUG** y haz clic en **Restart Embedded Rclone**. Esto detiene los montajes y las transferencias en curso.
3. Intenta montar de nuevo, haz clic en **Open log folder** y busca las líneas con "mountpoint".

Publica esas líneas y la salida de `dir /a` para la carpeta superior en [forum.rcloneview.com](https://forum.rcloneview.com). Elimina antes los nombres y los tokens.

## FAQ

**¿Quitar la carpeta vacía borrará mis archivos de la nube?** Una carpeta vacía que creaste para el montaje no tiene ningún vínculo con la nube. Antes de quitar nada, asegúrate de que no haya nada montado ahí y de que no sea la carpeta de tu aplicación de sincronización.

**¿Puedo montar varias nubes bajo una misma carpeta?** Sí. Añade un montaje por nube y da a cada uno su propio nombre de subcarpeta dentro de la misma carpeta superior.

## Qué es gratis y qué necesita PLUS

- Montar a mano, en una carpeta o en una letra de unidad: gratis.
- Mount Manager con motivos de error y **Remount**: gratis.
- Registro de rclone: gratis.
- Auto mount al iniciar: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Si los archivos se abren despacio desde la nueva carpeta, revisa a continuación [los ajustes del modo de caché](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [documentación de rclone mount](https://rclone.org/commands/rclone_mount/) · [Microsoft: rmdir](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir) · [Microsoft: Archivos a petición de OneDrive](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) · [Dropbox: archivos solo en línea](https://help.dropbox.com/sync/make-files-online-only)

---

**Guías relacionadas:**

- [Montar el almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Solucionar conflictos de letras de unidad al montar en Windows](https://rcloneview.com/support/blog/fix-mount-drive-letter-conflict-windows-rcloneview)
- [Solucionar Auto Mount cuando no funciona al iniciar](https://rcloneview.com/support/blog/fix-auto-mount-not-working-startup-rcloneview)
- [Solucionar la apertura lenta de archivos en montajes en la nube](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
