---
slug: graduating-move-school-google-drive-to-personal-account-rcloneview
title: "¿Te gradúas? Mueve el Google Drive de tu escuela a una cuenta personal antes de que se elimine — Paso a paso"
authors:
  - morgan
description: "¿Te gradúas? Copia el Google Drive de tu escuela a una cuenta personal de Google con RcloneView antes de que la escuela lo elimine: dos remotos, un Dry run y un trabajo Copy."
keywords:
  - ¿Te gradúas? Mueve el Google Drive de tu escuela a una cuenta personal antes de que se elimine
  - mover Google Drive de la escuela a una cuenta personal
  - copiar Google Drive de la universidad a Gmail personal
  - guardar archivos del Google Drive escolar antes de graduarse
  - transferir Google Drive de la cuenta escolar a la cuenta personal
  - cuenta de Google Drive de estudiante eliminada tras la graduación
  - copiar Google Drive entre dos cuentas sin descargar
  - rclone copiar Google Drive escolar a Drive personal
  - RcloneView Google Drive dos cuentas
tags:
  - RcloneView
  - google-drive
  - education
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Te gradúas? Mueve el Google Drive de tu escuela a una cuenta personal antes de que se elimine — Paso a paso

:::tip[Respuesta rápida]

- Conecta el Google Drive de tu escuela y tu Google Drive personal como dos remotos en RcloneView, previsualiza la transferencia con **Dry run** y luego ejecuta un **Copy** a una carpeta de tu Drive personal.
- Seis pasos; la configuración lleva unos 15 minutos y después la copia avanza sola. Necesitas los dos inicios de sesión de Google, una cuenta escolar todavía activa y espacio libre suficiente en la cuenta personal. Sin terminal y sin descargas a tu portátil.
- Los remotos, el trabajo Copy, Dry run y Folder Compare son gratuitos. Volver a ejecutar la copia cada semana hasta que cierre la cuenta usa Job Scheduling (PLUS).

:::

Tu cuenta escolar está a punto de cerrarse, y su Google Drive guarda cuatro años de ensayos, un proyecto final y tu portafolio. La mayoría de las escuelas cierran las cuentas de estudiantes según un calendario fijo después de que te vas, y los archivos desaparecen con ellas. El trabajo es tuyo; la cuenta no.

<!-- truncate -->

## Qué opción te conviene

Google tiene su propia herramienta para esto. Si tu escuela la activó, **Transfer your content** copia los archivos de Drive que te pertenecen (y Gmail) a una cuenta personal de Google; Google indica que puede tardar hasta una semana ([Ayuda de la Cuenta de Google](https://support.google.com/accounts/answer/6386856), a diciembre de 2026). Si tu escuela no la activó, no está disponible.

Usa RcloneView cuando esa herramienta esté desactivada, cuando quieras elegir carpetas o cuando también quieras una copia en una unidad USB.

## Antes de empezar

- **Consulta tu fecha límite** en la página de TI de tu escuela y empieza al menos dos semanas antes: los Drive grandes llevan tiempo y Google limita las subidas diarias por cuenta.
- **Revisa las normas de tu escuela.** Los datos de investigación o los archivos de un laboratorio pueden no ser tuyos. Pregunta si tienes dudas.
- **Conoce tu espacio.** Una cuenta personal de Google incluye hasta 15 GB, compartidos entre Gmail, Google Drive y Google Photos ([Ayuda de Google One](https://support.google.com/googleone/answer/9312312), a diciembre de 2026). Si tu Drive escolar es más grande, copia solo lo que necesitas o copia el resto a una unidad externa (el paso 4 muestra cómo).
- **RcloneView 1.7 o posterior** en Windows, macOS o Linux, en un equipo que pueda quedarse encendido mientras se ejecuta la copia.
- **Cómo viajan los datos.** RcloneView lee cada archivo del Drive escolar y lo sube al personal a través de tu conexión. No se guarda nada en tu disco.

## Paso 1 — Conecta el Google Drive de tu escuela

1. En la pestaña **Remote**, haz clic en **New Remote** y elige **Google Drive**.
2. Escribe un **Remote name**, por ejemplo `SchoolDrive`.
3. Haz clic en **Add Remote**. Tu navegador abre la página de inicio de sesión de Google.
4. Inicia sesión con tu cuenta escolar (a menudo a través de la página de acceso propia de la escuela) y permite el acceso.

Ahora deberías ver el **My Drive** de tu escuela abierto en un panel del Explorer. Si Google muestra una página que dice que la aplicación está bloqueada, el administrador de Google Workspace de tu escuela restringe qué aplicaciones de terceros pueden abrir datos de Drive ([Ayuda de Google Workspace para administradores](https://support.google.com/a/answer/7281227)). Solo la escuela puede levantarlo; pregunta a TI o recurre a la herramienta de transferencia de Google o a una descarga.

Si el diálogo advierte que el ID de cliente compartido de rclone puede ser lento o devolver 403, puedes continuar; si más tarde la copia da errores 403, consulta [Usar tu propio ID de cliente de Google Drive](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Paso 2 — Conecta tu Google Drive personal

1. Haz clic de nuevo en **New Remote**, elige **Google Drive** y llámalo `PersonalDrive`.
2. Haz clic en **Add Remote**. En el selector de cuentas de Google, elige tu cuenta personal de Gmail. Si el navegador entra directamente en la cuenta escolar, elige usar otra cuenta o pega el enlace de inicio de sesión en una ventana privada.

Ahora deberías tener ambos remotos. Abre `SchoolDrive` en el panel izquierdo y `PersonalDrive` en el derecho. Aquí, Google Drive está a la izquierda y un remoto alias de MEGA a la derecha:

<img src="/support/images/en/captures/windows/explorer-two-pane-win-dark-02.png" alt="RcloneView en Windows en modo oscuro con dos paneles del Explorer: a la izquierda la lista de carpetas raíz de Google Drive y a la derecha la lista de carpetas raíz de MEGA" class="img-large img-center" />

La barra de ruta del panel derecho muestra el espacio libre de la cuenta personal (`{free} free`). En el panel izquierdo, haz clic derecho en las carpetas que piensas copiar y elige **Get Size**. Si no caben, deja algunas fuera.

## Paso 3 — Crea una carpeta de destino en tu Drive personal

1. En el panel derecho, haz clic derecho y elige **New Folder**.
2. Ponle un nombre según su origen, por ejemplo `School-Drive-2026`.

Ahora deberías ver la carpeta vacía. Una carpeta aparte mantiene separados los archivos escolares y simplifica la comprobación del paso 6.

## Paso 4 — Configura el Copy y ejecuta un Dry run

1. En la pestaña **Home**, haz clic en **Copy**.
2. En **Configure Storage**, elige `SchoolDrive:` (o una sola carpeta dentro) como origen y `PersonalDrive:School-Drive-2026` como destino. Usa un nombre de trabajo como `school-to-personal`.
3. Opcional: haz clic en **Add Destination** y añade una carpeta de una unidad externa. Los mismos archivos van a ambos lugares en una sola ejecución (1:N, gratis).
4. Haz clic en **Next** dos veces para llegar a **Filtering Settings**. Si **Google Docs** está marcado entre los filtros predefinidos, desmárcalo, o tus Docs, Sheets y Slides se omitirán.
5. Haz clic en **Dry run**.

El paso **Configure Storage** se ve así. La captura proviene del diálogo **Sync** con Google Drive como origen y MEGA como destino; el diálogo **Copy** tiene el mismo paso.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Paso Configure Storage de RcloneView en Windows con Google Drive como Source y MEGA como Destination, con las opciones de dirección y un texto de advertencia debajo" class="img-large img-center" />

Ahora deberías ver la vista previa con cada archivo que se copiaría y cero archivos para eliminar. Elige **Copy**, no **Sync**: Sync hace que el destino coincida con el origen y puede eliminar archivos allí.

Algo que debes saber antes de ejecutarlo: Google Docs, Sheets y Slides no pueden pasar entre cuentas como archivos de Google en una copia simple. rclone los exporta, de forma predeterminada como `docx`, `xlsx` y `pptx` ([documentación de rclone sobre Google Drive](https://rclone.org/drive/)). Llegan como archivos de Office que puedes seguir abriendo y editando en Google Docs desde tu Drive personal, pero los comentarios y el historial de versiones se quedan atrás.

## Paso 5 — Ejecuta la copia

1. En la vista previa del Dry run, haz clic en **Run**. Se ejecuta exactamente el trabajo que previsualizaste.
2. Sigue el progreso en la pestaña **Transfer** de la parte inferior.
3. Haz clic en **Save to Jobs** si quieres volver a ejecutar la misma copia más tarde desde **Job Manager**. Una segunda ejecución solo copia archivos nuevos o modificados.

Ahora deberías ver el trabajo terminar en la pestaña **Transfer** con una hora en **Completed at**.

<RvCta title="Conserva tus trabajos escolares tras graduarte" subtitle="Copia el Google Drive de tu escuela directamente a tu cuenta personal de Google con una vista previa Dry run primero, sin descargar y volver a subir a mano." bullets={["Dos cuentas de Google en una ventana", "Dry run lista primero cada archivo", "Repeticiones semanales con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Paso 6 — Comprueba que funcionó

1. Selecciona la carpeta de origen escolar en el panel izquierdo y `PersonalDrive:School-Drive-2026` en el derecho.
2. En la pestaña **Home**, haz clic en **Compare**.
3. Cuando aparezca el resumen, activa **Show left-only files**. Lo que aparezca no llegó; selecciónalo y haz clic en **Copy right**.

<img src="/support/images/en/captures/windows/compare-win-dark-02.png" alt="Resumen Comparison Completed de RcloneView en Windows con Left Only 10, Right Only 0, Different 0 e Identical 27" class="img-large img-center" />

Un resultado como este (10 archivos solo a la izquierda) significa que esos archivos aún deben copiarse. Docs, Sheets y Slides pueden aparecer marcados porque los archivos exportados difieren de los originales; abre uno en tu Drive personal para confirmar que llegó. **Job History** en **Job Manager** también muestra la ejecución como **Completed** con su tamaño total y número de archivos.

## Archivos que otros compartieron contigo

Los archivos de **Shared with me** pertenecen a otra persona, así que la copia anterior los omite. Para conservar los que puedas quedarte, añade un tercer remoto de Google Drive: en **New Remote**, haz clic en **Show advanced options**, establece `shared_with_me` en **true**, inicia sesión con la cuenta escolar y copia los archivos que necesites. [Gestionar Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview) lo explica paso a paso.

## Ir más allá

¿Copias en abril pero te gradúas en junio? Programa el trabajo guardado con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) para recoger los nuevos trabajos del curso cada semana: modo **Simple**, **Every week** en el paso 4 del diálogo del trabajo. Consulta [Programación de trabajos y ejecución automatizada](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution). Las alertas por correo con tu propio servidor SMTP son gratuitas; RcloneView Email Relay (PLUS) las envía sin servidor propio.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Google dice que la aplicación está bloqueada al iniciar sesión con la cuenta escolar | Tu escuela restringe el acceso de terceros a Drive | Pide a TI que lo permita o usa **Transfer your content** de Google si está activado |
| El segundo remoto vuelve a abrir tu Drive escolar | El navegador reutilizó el inicio de sesión escolar | Elige otra cuenta en la página de Google o inicia sesión desde una ventana privada |
| Las subidas fallan con un error de cuota de almacenamiento | El almacenamiento de la cuenta personal está lleno | Copia menos carpetas o envía las carpetas grandes a una unidad externa con **Add Destination** |
| "Google Drive daily upload limit reached" | El límite diario de subida de Google para una cuenta | Vuelve a ejecutar el trabajo al día siguiente; los archivos ya copiados se omiten ([límite diario explicado](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)) |
| Muchos errores 403 durante la copia | Límites de frecuencia del ID de cliente compartido de rclone | [Crea tu propio ID de cliente](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview) y vuelve a ejecutar |

## Preguntas frecuentes

**¿Y mis fotos en el Google Photos de la escuela?** RcloneView no puede leer una biblioteca existente de Google Photos: Google solo deja que las aplicaciones de terceros vean las fotos que ellas mismas subieron, y un remoto de Google Photos necesita tu propio ID de cliente OAuth. Exporta la biblioteca con Google Takeout; [esta guía de Takeout](https://rcloneview.com/support/blog/backup-google-photos-external-drive-nas-rcloneview) muestra los pasos.

**¿Se conservan mis ajustes de uso compartido?** No. Las copias son archivos nuevos que pertenecen a tu cuenta personal; vuelve a compartirlos donde haga falta.

## Qué es gratis y qué necesita PLUS

- Remotos de Google Drive, el Explorer y **Get Size**: gratis.
- Trabajo Copy con Dry run, filtros y destinos 1:N: gratis.
- Folder Compare y Job History: gratis.
- Notificaciones por correo con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling: PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Aprende el resto del diálogo de trabajos, incluida la repetición de un trabajo guardado, en [Crear trabajos Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [Ayuda de la Cuenta de Google: Copiar contenido de tu cuenta escolar a otra cuenta](https://support.google.com/accounts/answer/6386856) · [Ayuda de Google One: Cómo funciona tu almacenamiento de Google](https://support.google.com/googleone/answer/9312312) · [Ayuda de Google Workspace para administradores: Controlar qué aplicaciones acceden a los datos de Google Workspace](https://support.google.com/a/answer/7281227) · [rclone: Google Drive](https://rclone.org/drive/)

---

**Guías relacionadas:**

- [Crear trabajos Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Comparar el contenido de carpetas](https://rcloneview.com/support/howto/rcloneview-basic/compare-folder-contents)
- [Gestionar Google Drive Shared with Me](https://rcloneview.com/support/blog/manage-google-drive-shared-with-me-rcloneview)
- [Límite diario de subida de Google Drive alcanzado](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview)
- [Crear un ID de cliente de Google Drive para rclone](https://rcloneview.com/support/blog/create-google-drive-client-id-for-rclone-step-by-step-rcloneview)

<CloudSupportGrid />
