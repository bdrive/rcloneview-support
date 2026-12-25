---
slug: rcloneview-wizard-first-cloud-backup-in-minutes
title: "rclone para principiantes: tu primera copia de seguridad en la nube en minutos con el Wizard — paso a paso en RcloneView"
authors:
  - jay
description: "rclone para principiantes: usa el Wizard de RcloneView para conectar Google Drive u OneDrive, previsualizar la copia y hacer tu primera copia de seguridad en la nube sin terminal."
keywords:
  - "rclone para principiantes: tu primera copia de seguridad en la nube en minutos con el Wizard"
  - rclone para principiantes
  - primera copia de seguridad en la nube
  - GUI de rclone para principiantes
  - rclone sin línea de comandos
  - copia de seguridad de la carpeta Documentos en Google Drive
  - copia de seguridad del PC en OneDrive
  - asistente de configuración de rclone
  - RcloneView Wizard
  - vista previa dry run de rclone
tags:
  - RcloneView
  - backup
  - rclone
  - guide
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# rclone para principiantes: tu primera copia de seguridad en la nube en minutos con el Wizard — paso a paso en RcloneView

:::tip[Respuesta rápida]

- Abre **Wizard** en la pestaña **Home**, elige **Backup**, inicia sesión en Google Drive u OneDrive en el navegador, escoge una carpeta y un destino, lee la vista previa y ejecútalo.
- Seis pasos, sin terminal. Ten a mano la contraseña de tu cuenta en la nube y piensa en una carpeta. rclone viene con RcloneView, así que no hay nada más que instalar.
- El Wizard, la vista previa y las repeticiones son gratis. Ejecutar la copia con un horario es Job Scheduling (PLUS).

:::

Tus documentos viven en un solo ordenador y has leído que rclone puede copiarlos a decenas de nubes. Entonces abriste el manual. En junio de 2026, una persona que usa Linux [escribió en el foro de rclone](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) que solo consiguió hacer funcionar rclone tras dos intentos fallidos. Esta guía deja primero una carpeta real respaldada y reserva las opciones para después.

<!-- truncate -->

## Novedades

El Wizard es una configuración guiada que te lleva de una app vacía a una tarea terminada. Está en RcloneView 1.5 y posteriores en Windows, macOS y Linux, y se abre solo la primera vez que inicias la app. Las demos interactivas llegaron en la 1.6. Con la 1.7 o posterior, también puedes iniciar un trabajo guardado directamente desde su vista previa de Dry run.

Hay seis tareas para elegir: **Mount**, **Secure Your Cloud (Crypt)**, **Backup**, **Sync**, **Compare** y **Browse**. Esta guía usa **Backup**, una copia en un solo sentido. Tus originales se quedan donde están y no se elimina nada en el destino.

## Antes de empezar

- RcloneView 1.7 o posterior, desde la [página de descarga](https://rcloneview.com/src/download.html).
- Una cuenta de Google Drive u OneDrive con espacio libre suficiente.
- Una carpeta que respaldar. Empieza con algo pequeño, por ejemplo `Documents/Taxes`.
- Un lugar distinto para la copia. Si tu carpeta Documentos ya se sincroniza con OneDrive, envía esta copia a Google Drive.

La primera pantalla del Wizard dice «takes about 3 minutes». Eso es la configuración; la subida depende de tu carpeta y de tu conexión.

## Paso 1 — Abre el Wizard y elige Backup

1. Inicia RcloneView. Si el Wizard no está abierto, haz clic en **Wizard** en la pestaña **Home**.
2. En «What would you like to do?», haz clic en **Backup**.
3. Haz clic en **Next**.

<img src="/support/images/en/captures/windows/wizard-win-dark-01.png" alt="Pantalla Welcome to RcloneView del Wizard con seis tareas: Mount, Secure Your Cloud (Crypt), Backup, Sync, Compare y Browse, con etiquetas Demo y un botón All demos" class="img-large img-center" />

Ahora deberías ver **Select Cloud Provider**. La etiqueta **Demo** de la tarjeta Backup abre un [recorrido de esta tarea](https://rcloneview.com/demo/backup-demo) en tu navegador.

## Paso 2 — Elige la nube que guardará la copia

1. Haz clic en **Google Drive** o **Microsoft OneDrive**, o escribe un nombre en **Search Provider**.
2. Haz clic en **Next**.
3. Ponle a la conexión un nombre corto, como `my-google-drive`. Así aparecerá la nube en todo RcloneView. rclone llama «remoto» a este tipo de conexión.

<img src="/support/images/en/captures/windows/wizard-win-dark-02.png" alt="Paso Select Cloud Provider del Wizard con un cuadro de búsqueda, pestañas de categorías y tarjetas de proveedores como Google Drive, Microsoft OneDrive y Dropbox, además del enlace Skip remote setup" class="img-large img-center" />

Si ya conectaste tu nube antes, haz clic en **Skip remote setup** y ve al paso 4.

## Paso 3 — Inicia sesión y deja que el Wizard lo verifique

1. Continúa. Tu navegador abre la página de inicio de sesión de Google o Microsoft.
2. Inicia sesión con la cuenta que debe guardar la copia y permite el acceso.
3. Vuelve a RcloneView. El Wizard prueba la conexión.

Ahora deberías ver que las comprobaciones pasan: conectar, autenticar y listar la carpeta superior. Escribes la contraseña en la página del propio proveedor, no en RcloneView. Más información: [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login).

## Paso 4 — Elige el origen y el destino

1. **Origen:** elige tu disco local y abre la carpeta que quieres respaldar, por ejemplo `Documents/Taxes`.
2. Haz clic en **Next**.
3. **Destino:** elige la nube que acabas de conectar.
4. Abre la carpeta que guardará la copia, o crea una allí, por ejemplo `Backup/Taxes`.
5. Haz clic en **Next**.

Ahora tu ordenador debería ser el origen y la nube, el destino. Compruébalo dos veces: si están al revés, la copia va en el sentido equivocado.

Usa una carpeta de destino distinta para cada origen. rclone copia [el contenido de la carpeta de origen](https://rclone.org/commands/rclone_copy/), no la carpeta en sí, así que dos copias dirigidas al mismo lugar se mezclarían.

La siguiente pantalla ofrece filtros de tamaño de archivo, antigüedad y profundidad de carpetas. Deja los valores predeterminados y haz clic en **Next**.

## Paso 5 — Lee la vista previa

El Wizard hace ahora un dry run real. Muestra lo que copiaría y todavía no ha salido nada de tu ordenador. Fíjate en tres cosas:

- **Los archivos por copiar.** ¿Son más o menos los que esperabas?
- **Los archivos por eliminar.** En un Backup debería ser 0.
- **Los nombres.** ¿Los reconoces o es la carpeta equivocada?

Si algo no cuadra, vuelve con **Back** y corrige la carpeta. También puedes cancelar la vista previa mientras se ejecuta.

## Paso 6 — Ejecuta la copia de seguridad

1. Haz clic en **Execute**.
2. Sigue el progreso en la pestaña **Transfer**, en la parte inferior de la ventana principal.

Ahora deberías ver cómo se cuentan tus archivos a medida que llegan. El Wizard también guardó tus respuestas como un trabajo en **Job Manager**, así que no tendrás que repetir estas pantallas para esta carpeta.

## Comprueba que funcionó

1. En un panel del explorador, abre una pestaña nueva con **+** y elige tu nube.
2. Ve a `Backup/Taxes`. Abre la carpeta de origen en el otro panel.
3. Compara los pies de panel: el número de archivos y el tamaño total deberían coincidir. Solo cubren un nivel de carpeta, así que comprueba las subcarpetas con clic derecho > **Get Size** en ambos paneles.
4. Haz clic derecho en un archivo de la carpeta en la nube, elige **Download** y ábrelo.

Si el destino ya tenía otros archivos, su recuento será mayor. Backup no los toca.

<RvCta title="Termina hoy tu primera copia de seguridad" subtitle="El Wizard de RcloneView conecta tu nube, muestra lo que se copiará y guarda la copia como un trabajo que puedes repetir." bullets={["Inicio de sesión en el navegador para Google Drive y OneDrive", "Vista previa antes de copiar nada", "Gratis en Windows, macOS y Linux"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ve más allá

### Repítelo la semana que viene

1. En la pestaña **Home**, haz clic en **Job Manager** y selecciona el trabajo.
2. Haz clic en **Dry run** y lee el resumen.
3. Haz clic en **Run** en la vista previa para iniciar exactamente ese trabajo.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-02.png" alt="Resumen de Dry run en el diálogo Sync que indica 7 MB will be transferred, 0 files, 0 dirs will be deleted, 10/10 files will be transferred, con See details, Cancel y Run" class="img-large img-center" />

La captura muestra este resumen en el diálogo Sync con otra nube. Los archivos que no han cambiado se omiten, así que una repetición copia solo lo nuevo o editado. Más en [Ejecutar y gestionar trabajos](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job).

### Deja que se ejecute solo

Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) ejecuta el trabajo por ti:

1. En **Job Manager**, selecciona el trabajo y haz clic en **Edit Job**.
2. Ve a **Step 4: Scheduling** y usa el modo **Simple** para ejecutarlo cada día o cada semana.
3. Haz clic en **Simulate** para ver las próximas ejecuciones y luego en **Save**.

Ahora deberías ver la próxima ejecución en **Upcoming Schedule**. RcloneView tiene que estar en marcha a esa hora: consulta [Programación de trabajos y ejecución automática](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

**Edit Job** también tiene **Keep old versions** (PLUS), en **Advanced Settings**. Si editas un archivo, la siguiente copia sustituye la versión anterior en la nube. Con esta opción activada, la versión anterior pasa antes a una carpeta con fecha.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| El inicio de sesión termina, pero falla la comprobación de la conexión | Iniciaste sesión con otra cuenta o no permitiste el acceso | Vuelve con **Back** e inicia sesión de nuevo con la cuenta correcta |
| El Wizard no acepta el nombre de la conexión | Ya existe un remoto con ese nombre | Escribe un nombre nuevo o usa **Skip remote setup** para trabajar con el existente |
| Documents, Desktop o Downloads parecen vacías en un Mac | macOS no ha dado a RcloneView acceso a esas carpetas | Sigue [No se ven las carpetas locales en Mac](https://rcloneview.com/support/howto/FAQ/cant-see-local-folders-on-mac) y reinicia RcloneView |
| Google Drive va lento o falla con un error 403 | El remoto usa el ID de cliente compartido de rclone, que comparte mucha gente | Añade el tuyo más adelante en **Edit Remote**: [Usa tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) |
| La vista previa muestra muchos más archivos de los esperados | El origen está una carpeta por encima | Vuelve con **Back** y abre la carpeta exacta |

La fila del ID de cliente importa si piensas seguir con Google Drive. El autor de rclone [publicó en noviembre de 2026](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28) que Google limitará mucho el ID compartido a partir del 1 de abril de 2027.

## Preguntas frecuentes

**¿No tiene rclone su propia GUI?** Sí. El comando [`rclone gui`](https://rclone.org/gui/) abre una página web en tu navegador, y mantienes abierta la ventana del terminal mientras la usas. RcloneView es una app de escritorio independiente basada en rclone, con este Wizard y los trabajos guardados en su propia ventana.

**¿Elijo Backup o Sync?** Backup. Sync hace que el destino coincida con el origen, lo que incluye eliminar archivos allí. Consulta [Copy, Sync o Move](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview).

**¿Puede el Wizard darme también una unidad en la nube que se abra al iniciar?** Sí. Elige **Mount** en su lugar. Montar es gratis, y el interruptor **Auto mount** (PLUS) de ese paso vuelve a conectar la unidad cuando se inicia RcloneView.

## Qué es gratis y qué necesita PLUS

- El Wizard, con las seis tareas y las demos: gratis.
- Dry run, y **Run** desde su vista previa: gratis.
- Los trabajos guardados que inicias a mano y Job History: gratis.
- Job Scheduling, Keep old versions y Auto mount: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Tienes una carpeta en la nube y un trabajo que puede repetirla. Añade la siguiente carpeta con el Wizard o configúrala en la ventana de trabajos: [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Descarga RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone gui](https://rclone.org/gui/) · [Foro de rclone: hacer rclone más fácil de usar](https://forum.rclone.org/t/make-rclone-more-user-friendly-with-a-little-effort/53911) · [Foro de rclone: usuarios de Google Drive, acción necesaria](https://forum.rclone.org/t/google-drive-and-google-photos-users-action-required/54005/28)

---

**Guías relacionadas:**

- [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Programación de trabajos y ejecución automática](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Copy, Sync o Move: ¿cuál borra archivos? (Conceptos básicos de copia en la nube)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)
- [Copia 3-2-1 en casa: un NAS más una nube, configurada desde el escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Crea tu propio ID de cliente de Google Drive para rclone — paso a paso (2026)](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
