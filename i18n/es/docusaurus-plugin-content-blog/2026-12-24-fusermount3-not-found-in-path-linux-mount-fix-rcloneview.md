---
slug: fusermount3-not-found-in-path-linux-mount-fix-rcloneview
title: "\"fusermount3\": executable file not found in $PATH — Soluciona el montaje de rclone en Linux"
authors:
  - robin
description: "Soluciona el error de montaje de rclone \"fusermount3\": executable file not found in $PATH en Linux: instala fuse3, comprueba el PATH y vuelve a montar en RcloneView."
keywords:
  - '"fusermount3": executable file not found in $PATH'
  - solucionar el montaje de rclone en Linux
  - failed to mount FUSE fs fusermount exec
  - instalar fuse3 para rclone
  - fusermount3 not found
  - rclone mount fuse3 Ubuntu
  - rclone mount Google Drive Linux
  - montar carpeta SFTP en Linux con GUI
  - RcloneView Mount Manager Linux
tags:
  - RcloneView
  - linux
  - mount
  - troubleshooting
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# "fusermount3": executable file not found in $PATH — Soluciona el montaje de rclone en Linux

:::tip[Respuesta rápida]

- Instala el paquete `fuse3` (en Debian o Ubuntu: `sudo apt install fuse3`) y vuelve a montar. Tu remoto y su inicio de sesión no son el problema.
- Tres pasos y tres comandos cortos de terminal. Necesitas permisos de `sudo` en el ordenador donde se ejecuta rclone.
- Montar a mano y **Remount** en RcloneView son gratis. Auto mount (PLUS) recupera el montaje cuando se inicia RcloneView.

:::

Usas Linux en el escritorio, Google no ofrece una aplicación de escritorio de Drive para él ([Ayuda de Google Drive](https://support.google.com/drive/answer/2375082), a diciembre de 2026), y rclone iba a poner Drive o tu servidor SFTP en el gestor de archivos. El remoto muestra los archivos sin problema, pero el montaje se detiene con una línea sobre un programa del que nunca has oído hablar. La razón habitual es que falta un paquete.

<!-- truncate -->

## Qué significa "fusermount3: executable file not found in $PATH"

El mensaje completo suele ser así:

```text
Fatal error: failed to mount FUSE fs: fusermount: exec: "fusermount3": executable file not found in $PATH
```

FUSE permite que un usuario normal conecte un sistema de archivos sin ser root. `fusermount3` es el pequeño programa auxiliar que hace esa conexión ([página del manual de Debian](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html)). rclone pidió a Linux que lo iniciara, y Linux no encontró ningún programa con ese nombre en las carpetas que figuran en `$PATH`.

Suele aparecer después de una actualización. rclone pasó su montaje en Linux de FUSE 2 a FUSE 3 en la versión 1.62 ([registro de cambios de rclone](https://rclone.org/changelog/)), así que un ordenador que solo tiene el antiguo `fusermount` deja de montar. En el foro de rclone lo encontraron [en Ubuntu 22.04 con Dropbox](https://forum.rclone.org/t/fusermount3-not-found-in-path/37977) y [en un servidor justo después de actualizar](https://forum.rclone.org/t/rclone-1-62-2-fatal-error-failed-to-mount-fuse-fs/37073).

Puedes encontrarlo en dos sitios:

- **En un terminal**, después de `rclone mount`, incluida la pestaña **Terminal** de RcloneView.
- **En el Mount Manager de RcloneView**, donde un montaje fallido tiene el estado **Error** con el motivo de rclone al lado.

El **Mount type** de RcloneView en Linux es `nfsmount` de forma predeterminada, que conecta a través de un servidor NFS local, mientras que `rclone mount` usa FUSE ([documentación de rclone](https://rclone.org/commands/rclone_mount/)). Aun así, RcloneView incluye FUSE como requisito para montar en Linux, con fuse3 recomendado, así que instálalo en cualquier caso.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| El paquete `fuse3` no está instalado | `command -v fusermount3` no muestra nada | Instala `fuse3` (paso 2) |
| Solo está instalado FUSE 2 | `command -v fusermount` muestra una ruta, `command -v fusermount3` no | Instala `fuse3`; el paquete antiguo no basta |
| rclone se ejecuta en otra máquina o en un contenedor | El pie de RcloneView muestra una dirección de servidor distinta de `127.0.0.1`, o inicias rclone con Docker | Instala `fuse3` donde se ejecuta rclone, no donde haces clic |
| `fuse3` está instalado, pero rclone recibe un `$PATH` más corto | El comando funciona en tu terminal, pero un script o servicio falla | Añade la carpeta que contiene `fusermount3` al `PATH` de ese script o servicio |
| El sistema es demasiado antiguo para ofrecer `fuse3` | El gestor de paquetes dice que no hay candidato para la instalación | Actualiza el sistema o usa el paso 4 |

## Soluciónalo paso a paso

### Paso 1 — Confirma que falta fusermount3

1. Abre un terminal en el ordenador donde se ejecuta rclone. En RcloneView puedes usar la pestaña **Terminal** de la parte inferior de la ventana.
2. Ejecuta:

```bash
command -v fusermount3
```

Ahora deberías ver una ruta como `/usr/bin/fusermount3` o ninguna salida. Si no hay salida, falta el programa: continúa con el paso 2. Si obtienes una ruta, salta al paso 3.

### Paso 2 — Instala el paquete fuse3

1. Ejecuta el comando de tu distribución:

| Distribución | Comando |
|---|---|
| Debian, Ubuntu y derivadas | `sudo apt update && sudo apt install fuse3` |
| Fedora y derivadas | `sudo dnf install fuse3` |
| Arch y derivadas | `sudo pacman -S fuse3` |

2. Comprueba el resultado:

```bash
fusermount3 -V
```

Ahora deberías ver una línea con un número de versión que empieza por 3. El paquete se llama `fuse3` en [Debian](https://packages.debian.org/stable/fuse3), [Fedora](https://packages.fedoraproject.org/pkgs/fuse3/fuse3/) y [Arch](https://archlinux.org/packages/extra/x86_64/fuse3/) (a diciembre de 2026). En otras distribuciones, busca `fuse3` en tu gestor de paquetes.

### Paso 3 — Vuelve a montar en RcloneView

Si el montaje ya existe:

1. En la pestaña **Remote**, haz clic en **Mount Manager**.
2. Busca la fila con el estado **Error** y haz clic en **Remount**.

Si usabas `rclone mount` y quieres lo mismo sin volver a escribir los flags:

1. En **Mount Manager**, haz clic en **New mount**.
2. Selecciona tu remoto de Google Drive o SFTP y usa **Browse** para elegir una carpeta dentro de él.
3. Elige el tipo de montaje **Standard**.
4. Define **Mount location** como una carpeta vacía de tu propiedad, por ejemplo `/home/you/GoogleDrive`.
5. Haz clic en **Save and mount**.

Ahora deberías ver que la fila cambia a **Mounted**. RcloneView lee el mismo tipo de `rclone.conf` que la línea de comandos; para encontrar el archivo que usa, abre **Remote Manager** y elige **Where are my remotes saved?** en su menú. La ventana de montaje se explica en [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive).

### Paso 4 — Plan B: no puedes instalar fuse3

Esto ocurre en versiones antiguas y en algunos sistemas NAS. Hay dos salidas:

- **Monta en tu escritorio en lugar de en el NAS.** Añade el NAS como [remoto SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) y móntalo en un ordenador Linux que tenga `fuse3`. En el NAS no cambia nada.
- **Un enlace del programa auxiliar antiguo al nombre nuevo.** Usuarios del foro de rclone [informaron de que funciona](https://forum.rclone.org/t/synoloy-nas-does-not-support-fuse3/36944) en un Synology, pero la respuesta que citan de la lista de correo de FUSE dice que no es una solución alternativa admitida. Trátalo como un parche temporal en una máquina que te puedas permitir romper.

Ahora deberías tener un montaje que funciona en al menos una máquina, sin cambiar el propio remoto.

## Confirma que está solucionado

1. En **Mount Manager**, la fila muestra **Mounted** y la línea de resumen termina en "0 need attention".
2. Abre el menú **⋯** de esa fila y haz clic en **Open folder**. Tu gestor de archivos muestra los archivos de la nube.
3. Copia un archivo de texto pequeño en la carpeta, espera unos segundos y actualiza el mismo remoto en el Explorer de RcloneView. El archivo aparece allí.

<RvCta title="Descubre por qué falló un montaje en Linux" subtitle="RcloneView muestra tus montajes en una tabla, indica el motivo que da rclone para un error y te permite volver a montar con un clic." bullets={["Mount Manager con Error y Remount", "Versiones nativas .deb, .rpm y AppImage", "Auto mount al iniciar la aplicación (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Si después aparece un mensaje distinto

Superar este error puede dejar otro al descubierto. Estos son los que suelen venir después (datos de terceros a diciembre de 2026):

| Mensaje o síntoma | Causa | Solución |
|---|---|---|
| `fusermount3: mount failed: Permission denied` | Restricciones de AppArmor en versiones recientes de Ubuntu, según la [documentación de rclone](https://rclone.org/commands/rclone_mount/) | La documentación sugiere `sudo aa-disable /usr/bin/fusermount3` (de `apparmor-utils`). Esto elimina el perfil de AppArmor de ese programa, así que úsalo solo si ves este mensaje |
| El montaje falla solo con **Allow other** activado | FUSE rechaza la opción hasta que el sistema la permita | Desactiva **Allow other**, o quita el `#` delante de `user_allow_other` en `/etc/fuse.conf`, como [hizo un usuario del foro](https://forum.rclone.org/t/rclone-mount-fails-with-daemon-mode/44106) |
| `AppImages require FUSE to run` | El propio AppImage necesita FUSE 2, una biblioteca aparte | En Ubuntu 22.04 y posteriores, instala `libfuse2` (`libfuse2t64` en 24.04) junto a `fuse3` ([documentación de AppImage](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)), o usa el `.deb` o el `.rpm` |

## Evítalo la próxima vez

- **Instala `fuse3` junto con la aplicación.** En un ordenador nuevo, añádelo antes del primer montaje. RcloneView también necesita GTK+ 3 y una sesión de escritorio en X11 o Wayland; no funciona en un servidor sin pantalla.
- **Conserva `fuse3` cuando limpies paquetes.** Si algo te propone eliminarlo, recuerda que tus montajes dependen de él.
- **Deja que el montaje vuelva solo.** Edita el montaje y activa **Auto mount** (PLUS — incluido en la prueba gratuita de 14 días), y luego activa **Launch at login** en Settings → **General**. Si un montaje automático falla, Mount Manager muestra **Disconnected** o **Error** en lugar de dejarte con una carpeta vacía y sin explicación.

## ¿Sigue sin funcionar?

1. Abre Settings → **Embedded Rclone** y marca **Enable rclone Logging**.
2. Pon **Log level** en **DEBUG** y haz clic en **Restart Embedded Rclone**. Un reinicio detiene los montajes y las transferencias en curso.
3. Intenta montar de nuevo.
4. Haz clic en **Open log folder** y busca las líneas en torno a "failed to mount".

Publica esas líneas, tu distribución y su versión en [forum.rcloneview.com](https://forum.rcloneview.com). Elimina antes los nombres de cuenta y los tokens.

## FAQ

**¿Tengo que instalar también rclone?** No. RcloneView incluye su propio rclone. Solo el paquete FUSE viene de tu distribución.

**¿Tengo que añadir de nuevo el remoto de Google Drive?** No. El error se refiere a un programa de tu ordenador, así que el remoto y su inicio de sesión se quedan como están.

**¿Puedo obtener RcloneView desde AUR, Snap o Flathub?** No. Descarga el `.deb`, `.rpm` o `.AppImage` desde rcloneview.com.

## Qué es gratis y qué necesita PLUS

- Montar y desmontar a mano: gratis.
- Mount Manager con motivos de error y **Remount**: gratis.
- El Terminal integrado y el registro de rclone: gratis.
- Auto mount al iniciar: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con el montaje en marcha, decide cuánto debe guardar en caché localmente: [Los ajustes de caché que importan](https://rcloneview.com/support/blog/make-mounted-google-drive-feel-like-drive-for-desktop-cache-settings-rcloneview) repasa los valores para un Google Drive montado.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [documentación de rclone mount](https://rclone.org/commands/rclone_mount/) · [registro de cambios de rclone](https://rclone.org/changelog/) · [página del manual de fusermount3](https://manpages.debian.org/bookworm/fuse3/fusermount3.1.en.html) · [AppImage: FUSE](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)

---

**Guías relacionadas:**

- [Montar almacenamiento en la nube como unidad local](https://rcloneview.com/support/howto/rcloneview-basic/mount-cloud-storage-as-a-local-drive)
- [Auto Mount al iniciar — unidades en la nube siempre listas en RcloneView](https://rcloneview.com/support/blog/auto-mount-startup-rcloneview)
- [Solucionar el icono de la bandeja del sistema que falta en Linux](https://rcloneview.com/support/blog/fix-linux-system-tray-icon-missing-rcloneview)
- [Solucionar la apertura lenta de archivos en montajes en la nube](https://rcloneview.com/support/blog/fix-mount-slow-file-open-vfs-cache-mode-rcloneview)

<CloudSupportGrid />
