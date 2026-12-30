---
slug: automatically-back-up-a-folder-to-the-cloud-on-windows-rcloneview
title: "Haz copia de seguridad automática de una carpeta de Windows en la nube (sin scripts del Programador de tareas) — OneDrive, Google Drive o Backblaze B2"
authors:
  - tayson
description: "Haz copia de seguridad diaria de una carpeta de Windows en OneDrive, Google Drive o Backblaze B2 con RcloneView: un trabajo Copy y una programación, sin archivos por lotes ni Programador de tareas."
keywords:
  - copia de seguridad automática de una carpeta de Windows en la nube
  - copia de seguridad de una carpeta en la nube sin el Programador de tareas
  - rclone copia de seguridad programada Windows GUI
  - copia de seguridad automática de carpetas Windows 11
  - copia diaria de archivos de oficina en OneDrive
  - programar copia de una carpeta en Google Drive desde Windows
  - copia de una carpeta de Windows en Backblaze B2
  - copia de seguridad en la nube para pequeñas empresas sin informático
  - RcloneView Job Scheduling
tags:
  - RcloneView
  - windows
  - backup
  - automation
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Haz copia de seguridad automática de una carpeta de Windows en la nube (sin scripts del Programador de tareas) — OneDrive, Google Drive o Backblaze B2

:::tip[Respuesta rápida]

- Guarda un trabajo **Copy** de tu carpeta a OneDrive, Google Drive o Backblaze B2 y ponlo en **Every day** en el paso **Scheduling** del trabajo. Sin archivo por lotes, sin entrada en el Programador de tareas, sin terminal.
- Cinco pasos. Necesitas la carpeta, una cuenta en la nube y un PC que esté activo y con RcloneView en marcha a la hora programada.
- El trabajo Copy, Dry Run y Job History son gratis. La programación diaria es Job Scheduling (PLUS).

:::

Tu oficina guarda facturas, contratos y hojas de cálculo en una carpeta de un PC con Windows, y nadie del equipo se ocupa de la informática. El consejo habitual es un archivo por lotes que llama a rclone, más una entrada en el Programador de tareas que lo inicia. Funciona hasta que hay que cambiar el script, o hasta que alguien pregunta si la copia de anoche se ejecutó.

<!-- truncate -->

## Antes de empezar

- **RcloneView 1.7 o posterior** en el PC que contiene la carpeta.
- **La carpeta que quieres proteger**, por ejemplo `D:\Office`.
- **Un destino en la nube:**

| Destino | Qué tener a mano |
|---|---|
| OneDrive | El inicio de sesión de la cuenta de Microsoft. Una cuenta de trabajo puede necesitar que un administrador apruebe la app |
| Google Drive | El inicio de sesión de la cuenta de Google. Para un trabajo que se ejecuta a diario, [tu propio client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id) evita la lentitud y los errores 403 del que comparte rclone |
| Backblaze B2 | Un bucket, un **Application Key ID** y una **Application Key** |

- **Una hora en la que el PC esté encendido.** RcloneView es una app de escritorio, no un servicio de Windows, así que tiene que estar en marcha cuando toque la copia. La hora de comer es mejor opción que las 2 de la madrugada si todos apagan a las seis.

## Paso 1 — Conecta la nube

1. En la pestaña **Remote**, haz clic en **+ New Remote**.
2. Elige el proveedor:
   - **OneDrive o Google Drive:** escribe un **Remote name**, como `OfficeCloud`, y haz clic en **Add Remote**. Inicia sesión en la página del navegador que se abre.
   - **Backblaze B2:** escribe `b2` en **Search Provider**, selecciona **Backblaze B2** y pega el Key ID en **account** y la Application Key en **key**. Haz clic en **Add Remote**.

Ahora deberías ver el nuevo remoto abierto en un panel del Explorer. Las guías muestran las pantallas de ambas opciones: [inicio de sesión en el navegador](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) y [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze).

## Paso 2 — Crea el trabajo Copy

Elige **Copy** en lugar de **Sync**. Sync deja el destino idéntico al origen, así que un archivo borrado por error en la oficina también desaparece de la carpeta en la nube en la siguiente ejecución. [copy de rclone](https://rclone.org/commands/rclone_copy/) no borra archivos del destino.

1. En el panel izquierdo, abre la carpeta que quieres copiar. En el derecho, abre la nube y la carpeta que guardará la copia, por ejemplo `OfficeCloud:Backup/Office`. En un remoto B2, el primer nivel de carpetas es el bucket.
2. En la pestaña **Home**, haz clic en **Copy**.
3. En **Configure Storage**, comprueba que la carpeta de Windows es el origen y la carpeta en la nube, el destino.
4. Escribe un **Job Name**, como `office-daily`. Solo se permiten letras, números, `-` y `_`.
5. Haz clic en **Next**. Deja **Advanced Settings** con los valores predeterminados.
6. En **Filtering Settings**, añade lo que no quieras subir. La regla personalizada `.tmp`, por ejemplo, omite los archivos temporales.
7. Haz clic en **Save to Jobs**.

Ahora deberías ver `office-daily` en **Job Manager**, en la pestaña **Home**, con **Unscheduled** en **Upcoming Schedule**.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-01.png" alt="Ventana Jobs de RcloneView en Windows con un trabajo Sync y un trabajo Copy, las columnas Job Type, Details, Upcoming Schedule (ambos Unscheduled), Last execution, Created At e History, y los botones Add Job, Edit Job, Dry run y Run" class="img-large img-center" />

Los trabajos de la captura parten de Google Drive; el tuyo muestra tu carpeta de Windows a la izquierda de la flecha.

## Paso 3 — Previsualiza y ejecútalo una vez a mano

Una programación repite todo lo que hace el trabajo, incluidos los errores. Ejecútalo una vez mientras lo observas.

1. En **Job Manager**, selecciona `office-daily` y haz clic en **Dry run**.
2. Lee la lista de archivos que se copiarían. Si está vacía o muestra archivos equivocados, haz clic en **Edit Job** y corrige las carpetas.
3. Haz clic en **Run** en la vista previa para iniciar ese mismo trabajo.

Ahora deberías ver los archivos en curso en la pestaña **Transfer**, en la parte inferior de la ventana. Esta primera ejecución sube la carpeta entera, así que resérvale una tarde si es grande. Las siguientes omiten los archivos que ya son idénticos en la nube.

## Paso 4 — Prográmalo para todos los días

Esto es Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días), y sustituye a la entrada del Programador de tareas.

1. En **Job Manager**, selecciona el trabajo, haz clic en **Edit Job** y ve a **Scheduling**.
2. Marca **Enable schedule** y deja seleccionado **Simple**.
3. Pon **Repeat** en **Every day** y elige la hora junto a **At**, por ejemplo `12:30`.
4. Haz clic en **Simulate**. Aparecen un calendario y las próximas 10 ejecuciones.
5. Haz clic en **Save**.

<img src="/support/images/en/captures/windows/schedule-simple-win-dark-01.png" alt="Ventana Edit Job de RcloneView en Windows en el paso Scheduling: Enable schedule marcado, Simple seleccionado, Repeat Every day a las 02:00, el botón Simulate, un calendario de tres meses y las primeras 10 ejecuciones" class="img-large img-center" />

Ahora deberías ver la próxima ejecución en **Upcoming Schedule**. Para que solo se ejecute en días laborables, cambia a **Advanced** e introduce Minute `30`, Hour `12` y Day of Week `1-5` (0 es domingo). La [guía de programación de trabajos](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) explica cada campo.

## Paso 5 — Mantén RcloneView en marcha

Esta es la parte que Windows le resuelve a quien usa un script y que aquí tienes que configurar tú, una sola vez.

1. Abre la pestaña **Settings**, haz clic en **General settings** y activa **Launch at login**. RcloneView se iniciará cuando alguien inicie sesión en Windows.
2. Activa **Start minimized** para que se quede en la bandeja del sistema en lugar de abrirse en el escritorio.
3. En Windows 11, ve a **Start** > **Settings** > **System** > **Power & battery** > **Screen, sleep, & hibernate timeouts** y aumenta **Make my device sleep after** para que el PC siga activo a la hora de la copia ([página de Microsoft sobre la configuración de energía](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734), a diciembre de 2026).

Tras el siguiente inicio de sesión deberías ver el icono de RcloneView en la bandeja. Los trabajos programados solo se ejecutan desde la ventana principal de RcloneView, así que revisa **Quit on close** en la misma página de ajustes: si está activado, al cerrar esa ventana se cierra la app y, con ella, la programación.

## Comprueba que ha funcionado

Cuando haya pasado la primera hora programada:

1. Abre **Job Manager** y haz clic en el icono **History** de la fila del trabajo.
2. Mira la línea más reciente. **Execution Type** debería indicar **Scheduled**, y **Status**, completado (completed).
3. Compara **Files** y **Total Size** con lo que cambió ese día. Cero archivos es normal si nadie editó nada.

<img src="/support/images/en/captures/windows/job-manager-history-win-dark-02.png" alt="Ventana del historial de un trabajo de RcloneView en Windows con una ejecución Manual marcada como completed, 0 B y 0 archivos, y los filtros Today, Yesterday, Last week y Last month" class="img-large img-center" />

La captura muestra una ejecución manual; una programada aparece en la misma tabla. Esta lista también sustituye al archivo de registro que escribiría un script: **Yesterday** y **Last week** la acotan cuando alguien pregunta.

Después, prueba una restauración. Abre la carpeta en la nube, haz clic derecho en un documento, elige **Download** y abre la copia.

<RvCta title="Una copia diaria, sin scripts que mantener" subtitle="RcloneView reúne en un solo trabajo la carpeta, el destino, la programación y el historial de la copia de tu oficina." bullets={["Dry Run muestra los archivos antes de subirlos", "Ejecución diaria con Job Scheduling (PLUS)", "Job History registra cada ejecución"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ve más allá

- **Conserva la versión de ayer.** Un trabajo Copy sobrescribe en la nube los archivos modificados. Activa **Keep old versions** (PLUS) en **Advanced Settings** y el archivo reemplazado pasará a una carpeta de copia con marca de tiempo. Elige una carpeta de copia que esté fuera del destino.
- **Recibe un correo tras cada ejecución.** El correo con tu propio servidor SMTP es gratis; el RcloneView Email Relay (PLUS) no necesita datos SMTP. Consulta las [notificaciones de trabajos por correo](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview).
- **Añade una segunda nube.** **Add Destination**, en **Configure Storage**, envía la misma carpeta a dos sitios, gratis.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| No hay ninguna línea **Scheduled** en el historial | El PC estaba apagado o suspendido, nadie había iniciado sesión o RcloneView estaba cerrado | Repite el paso 5 o pasa la ejecución al horario de trabajo. Más comprobaciones en [Solucionar una sincronización programada que no se ejecuta](https://rcloneview.com/support/blog/fix-scheduled-sync-not-running-rcloneview) |
| "can't copy - source file is being updated" | El archivo cambió mientras se subía; rclone detiene ese archivo a propósito ([documentación de rclone](https://rclone.org/local/)) | Cierra el programa que escribe en él o programa la ejecución para una hora más tranquila |
| "Need admin approval" al añadir OneDrive | La configuración de Microsoft 365 de la empresa bloquea las apps nuevas | Pídeselo al administrador; consulta [las dos formas de solucionarlo](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview) |
| "Google Drive daily upload limit reached" | La primera subida alcanzó el límite de Google de unos 750 GB al día ([documentación de rclone](https://rclone.org/drive/), a diciembre de 2026) | Vuelve a ejecutar el trabajo al día siguiente; los archivos ya copiados se omiten |

## FAQ

**¿Puede ejecutarse cada 5 minutos?** Sí, **Simple** también ofrece **Every X minutes**. Un script necesita una protección para que no empiece una segunda copia mientras la primera sigue en marcha. Aquí, mira **Time Spent** en el historial y elige un intervalo bastante mayor. Para documentos de oficina, suele bastar con cada hora.

**¿Se ejecuta si nadie ha iniciado sesión en Windows?** No. RcloneView es una app de escritorio y necesita una sesión iniciada. Si el PC se reinicia por la noche, la programación se reanuda cuando alguien inicia sesión y **Launch at login** abre la app.

**Ya tengo un script de rclone. ¿Tengo que empezar de cero?** No. RcloneView está basado en rclone. Vuelve a crear el origen y el destino del script como un trabajo, compara el resultado con **Dry run** y luego desactiva la antigua entrada del Programador de tareas para que no se solapen.

## Qué es gratis y qué necesita PLUS

- Conexiones a la nube, el trabajo Copy y Dry Run: gratis
- Job History y el correo con tu propio servidor SMTP: gratis
- Job Scheduling: PLUS
- Keep old versions y el RcloneView Email Relay: PLUS

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Revisa el historial una vez por semana durante el primer mes. Cuando todo salga bien de forma constante, añade también una copia local: [copia 3-2-1 con un NAS y una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) muestra cómo encajan las piezas.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [rclone copy](https://rclone.org/commands/rclone_copy/) · [rclone: sistema de archivos local](https://rclone.org/local/) · [rclone: Google Drive](https://rclone.org/drive/) · [Microsoft: configuración de energía en Windows 11](https://support.microsoft.com/en-us/windows/power-settings-in-windows-11-0d6a2b6b-2e87-4611-9980-ac9ea2175734)

---

**Guías relacionadas:**

- [Programación de trabajos y ejecución automática](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [Ejecutar y gestionar trabajos](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Notificaciones de trabajos por correo con tu propio servidor SMTP](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)
- [Copia de seguridad 3-2-1 en casa: un NAS y una nube](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
