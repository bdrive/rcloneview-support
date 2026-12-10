---
slug: google-drive-daily-upload-limit-reached-750gb-rcloneview
title: "Google Drive \"User rate limit exceeded\" después de 750 GB: el límite diario de subida explicado — y cómo terminar la subida"
authors:
  - tayson
description: "\"User rate limit exceeded\" en Google Drive después de 750 GB es el límite diario de subida. Descubre cómo RcloneView detiene, reanuda y programa grandes subidas de archivos RAW."
keywords:
  - 'Google Drive "User rate limit exceeded" después de 750 GB: el límite diario de subida explicado'
  - límite diario de subida de 750 GB en Google Drive
  - '"User rate limit exceeded" rclone Google Drive'
  - userRateLimitExceeded 403 subida a Google Drive
  - límite diario de subida de Google Drive alcanzado
  - rclone límite de 750GB por día
  - subir una gran biblioteca de fotos a Google Drive
  - reanudar la subida a Google Drive al día siguiente rclone
  - programar copia de seguridad de Google Drive con RcloneView
  - copia de seguridad de archivos RAW en Google Drive
tags:
  - RcloneView
  - google-drive
  - troubleshooting
  - photography
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Google Drive "User rate limit exceeded" después de 750 GB: el límite diario de subida explicado — y cómo terminar la subida

:::tip[Respuesta rápida]

- Si el error empieza después de unos 750 GB en un día, has alcanzado el límite diario de subida de Google Drive. Nada lo aumenta: espera a que se renueve (en 24 horas) y vuelve a ejecutar el mismo trabajo. Los archivos ya copiados se omiten.
- RcloneView 1.7 o posterior detiene el trabajo con "Google Drive daily upload limit reached" en lugar de reintentar durante días. Volver a ejecutarlo es un clic; repartir una biblioteca grande en varios días se hace con una programación. Sin terminal.
- La gestión del límite, los reintentos de trabajos, Dry Run y Job History son gratuitos. Ejecutar el trabajo cada noche requiere Job Scheduling (PLUS), incluido en la prueba gratuita de 14 días.

:::

Fotografiaste una temporada de bodas en RAW, tu NAS guarda los originales y quieres una segunda copia en Google Drive. La primera subida de 2 TB va bien durante horas y, de pronto, cada archivo falla con `User rate limit exceeded` y la barra de progreso apenas se mueve. No cambiaste nada y los archivos no son el problema: Google tiene un tope diario y acabas de alcanzarlo.

<!-- truncate -->

## Qué significa "User rate limit exceeded"

Google devuelve `Error 403: User rate limit exceeded` (reason `userRateLimitExceeded`) en dos situaciones distintas, y la solución depende de en cuál estés:

1. **El límite diario de subida.** La ayuda para administradores de Google dice que cada usuario "puede subir y copiar 750 GB a Drive en 24 horas", que los usuarios que lo alcanzan "no pueden subir ni copiar más archivos hasta que el límite se renueve" y que "solo se completa la subida del primer archivo que supera el límite" ([Ayuda de Google Workspace para administradores: Límites de almacenamiento y subida](https://support.google.com/a/answer/172541), a diciembre de 2026). La documentación de Drive de rclone describe el mismo límite de 750 GiB por día ([rclone: Google Drive](https://rclone.org/drive/)).
2. **Demasiadas solicitudes a la API.** Un remoto que usa el ID de cliente compartido de rclone comparte su cuota de solicitudes con muchos otros usuarios de rclone, así que puede alcanzar límites de frecuencia con cualquier volumen.

En el [hilo del foro de rclone](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956) detrás de esta búsqueda, la copia de un usuario se detuvo con este mismo mensaje y la velocidad de transferencia siguió en cero incluso después de ralentizar rclone. Un miembro experimentado del foro señaló la cuota diaria de subida de 750 GB y añadió que Google no la aumenta a petición: hay que esperar a que se renueve.

Antes de 1.7, un trabajo que alcanzaba el límite podía seguir reintentando mucho después de llegar al tope. Desde la versión 1.7, RcloneView reconoce el límite diario de Google, detiene el trabajo y muestra el diálogo **Google Drive daily upload limit reached**, que explica que volver a ejecutar el trabajo más tarde omite los archivos ya copiados.

## Causas y soluciones

| Causa | Cómo comprobarlo | Solución |
|---|---|---|
| Se alcanzó el límite diario de subida de 750 GB | El error empezó tras una subida grande; los archivos transferidos en las últimas 24 horas suman unos 750 GB; RcloneView muestra **Google Drive daily upload limit reached** | Espera hasta 24 horas y vuelve a ejecutar el mismo trabajo (pasos 1–3). Para una biblioteca grande, ejecútalo una vez al día (paso 4) |
| Límite de frecuencia de la API en el ID de cliente compartido de rclone | El error aparece pronto, con volúmenes pequeños; **Edit Remote** muestra el aviso sobre el ID de cliente compartido de rclone | Crea tu propio ID de cliente ([guía](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id)) y vuelve a ejecutar el trabajo |
| La misma cuenta de Google sube desde otro sitio | Otro PC, Drive for desktop o una copia del teléfono sube a la misma cuenta el mismo día | Los 750 GB son por usuario: pausa las otras subidas o inclúyelas en tu plan diario |
| Un solo archivo mayor que lo que queda del límite de hoy | Un vídeo o archivo comprimido enorme en la cola | Solo se completa el primer archivo que supera el límite; deja que el trabajo se detenga y la siguiente ejecución continúa con los archivos restantes |

## Solucionarlo paso a paso

Los pasos siguen el trabajo de una fotógrafa que copia una carpeta del NAS con archivos RAW a Google Drive. Las etiquetas provienen de nuestra guía [Create Sync jobs](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

### Paso 1 — Lee el mensaje de parada y anota la hora

1. Cuando el trabajo se detenga, lee el diálogo. **Google Drive daily upload limit reached** confirma la causa 1 de la tabla.
2. Anota la hora. El límite se renueva en 24 horas, así que planifica la siguiente ejecución para mañana a la misma hora o más tarde.
3. No vuelvas a iniciar el trabajo enseguida. Más intentos contra un límite agotado no mueven datos.

Ahora deberías ver el trabajo detenido, con los archivos subidos hasta ahora ya en Google Drive.

### Paso 2 — Revisa el ajuste de reintentos del trabajo

Desde 1.7, el ajuste de reintentos vuelve a ejecutar de verdad un trabajo Sync o Copy fallido. Eso ayuda con errores de red breves, no con el límite diario, así que mantén el valor predeterminado.

1. Abre **Job Manager** en la pestaña **Home**, selecciona el trabajo y haz clic en **Edit Job**.
2. Haz clic en **Next** para llegar a **Advanced Settings** y desplázate hasta **Error control**.
3. Deja **Retry the entire operation if it fails this many times** vacío para usar el valor predeterminado de rclone, 3, o escribe un número.
4. Haz clic en **Save**.

Ahora deberías ver el campo de reintentos como en la captura: vacío, con el valor predeterminado de rclone, 3, en gris.

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="Diálogo Sync de RcloneView en macOS, paso Advanced Settings, con Detect renamed files y Keep old versions desactivados y el campo Retry the entire operation if it fails this many times de Error control vacío con el valor predeterminado 3 de rclone" class="img-large img-center" />

### Paso 3 — Vuelve a ejecutar el trabajo cuando el límite se renueve

1. Al día siguiente, abre **Job Manager**, selecciona el mismo trabajo y haz clic en **Dry run**.
2. Revisa la vista previa: los archivos que ya llegaron a Google Drive no aparecen para copiar, solo el resto.
3. Haz clic en **Run** en la vista previa para iniciar exactamente el trabajo que previsualizaste.

Ahora deberías ver en la pestaña **Transfer** que la transferencia continúa donde se detuvo la última ejecución. En una biblioteca de 2 TB esto supone tres o cuatro ejecuciones, una por día.

### Paso 4 — Reparte una biblioteca grande en varios días con una programación

Para un archivo de varios terabytes, deja que RcloneView inicie el trabajo cada noche.

1. En **Job Manager**, selecciona el trabajo y haz clic en **Edit Job**, luego ve al paso **Scheduling**. Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días) ejecuta trabajos guardados según un horario.
2. Activa **Enable schedule** y elige **Simple**.
3. Elige **Every day** y una hora en la que nadie necesite el ancho de banda de subida, por ejemplo las 02:00.
4. Haz clic en **Simulate** para ver las próximas ejecuciones y luego en **Save**.

Ahora deberías ver un calendario con las próximas ejecuciones, como en la captura (tomada en otro trabajo, Summer Photos Backup).

<img src="/support/images/en/captures/macos/schedule-simple-mac-dark-01.png" alt="Paso Scheduling de Edit Job en RcloneView para macOS con Enable schedule activado, modo Simple en Every day a las 02:00 y el resultado de Simulate con un calendario de tres meses y las próximas diez ejecuciones" class="img-large img-center" />

Cada ejecución nocturna sube hasta alcanzar el límite o terminar, y la noche siguiente continúa. RcloneView debe estar abierto para los trabajos programados, que se ejecutan desde la ventana principal. Consulta [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).

¿Sin PLUS? Divide la biblioteca: un trabajo guardado por carpeta de año (2023, 2024, 2025), cada uno de menos de 750 GB, y ejecuta uno al día a mano.

<RvCta title="Termina una subida a Google Drive de varios días" subtitle="RcloneView se detiene en el límite diario de subida de Google en lugar de reintentar durante días, y la siguiente ejecución omite los archivos ya copiados." bullets={["Se detiene con un diálogo de límite diario", "Dry Run muestra lo que falta", "Ejecuciones nocturnas con Job Scheduling (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Confirma que está solucionado

1. Abre **Job Manager** y haz clic en el icono de historial junto al trabajo.
2. Mira la ejecución más reciente en Job History. Sus detalles listan los **Changed Items** con la Action **Transferred**.
3. Cuando una ejecución ya no tiene nada que copiar, un **Dry run** del trabajo no muestra archivos para transferir. Tu archivo RAW existe ahora dos veces: en el NAS y en Google Drive.

## Evítalo la próxima vez

- **Planifica la primera subida.** Divide el tamaño de la biblioteca entre unos 700 GB para estimar los días y avisa a clientes o a tu equipo de cuándo estará lista la segunda copia.
- **Usa tu propio ID de cliente.** Elimina la causa 2 de la tabla; sigue [Use Your Own Google Drive Client ID](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).
- **Recibe un aviso cuando termine una ejecución.** Email Notifications a través de tu propio servidor SMTP son gratuitas. Sin servidor SMTP, las envía RcloneView Email Relay (PLUS); los correos de ejecuciones programadas necesitan Job Scheduling.
- **Mantén pequeños los cambios diarios.** Tras la primera subida, las ejecuciones nocturnas solo copian las sesiones nuevas.

## ¿Sigue sin funcionar?

Si el error aparece con volúmenes pequeños o el trabajo nunca se detiene con el diálogo de límite diario, recoge un registro:

1. Abre Settings → **Embedded Rclone** y activa **Enable rclone Logging**.
2. Ajusta **Log level** a DEBUG.
3. Haz clic en **Restart Embedded Rclone**.
4. Vuelve a ejecutar el trabajo hasta que aparezca el error.
5. Haz clic en **Open log folder** y envía el archivo a rcloneview@bdrive.com o publícalo, sin datos secretos, en el [foro de RcloneView](https://forum.rcloneview.com).

## Preguntas frecuentes

**¿Puedo pedir a Google que aumente el límite de 750 GB?** No. En el hilo del foro, la respuesta fue que Google no lo cambia a petición; el límite simplemente se renueva.

**¿Cuenta la descarga desde Google Drive?** El límite de 750 GB es para subir y copiar a Drive. Descargar a tu NAS es la dirección contraria y no forma parte de él.

## Qué es gratis y qué necesita PLUS

- Detenerse en el límite diario de subida de Google Drive y omitir los archivos copiados en la siguiente ejecución: gratis.
- **Retry the entire operation if it fails this many times**, Dry Run y Job History: gratis.
- Email Notifications con tu propio servidor SMTP: gratis. RcloneView Email Relay: PLUS.
- Job Scheduling (ejecuciones nocturnas): PLUS.

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Configura el trabajo para que se ejecute cada noche y deja que avance por el archivo; [Job scheduling and Automated Execution](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution) cubre las opciones de programación y cómo revisar las ejecuciones programadas.

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

Si también fotografías con el teléfono, RcloneView Mobile explora y transfiere entre 68 nubes gratis, y con PLUS añade streaming, sincronización, copia de seguridad de fotos y liberar espacio: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753). Lee [cómo RcloneView Mobile hace copia de seguridad de tu teléfono en tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud).

**Fuentes:** [Ayuda de Google Workspace para administradores: Límites de almacenamiento y subida](https://support.google.com/a/answer/172541) · [rclone: Google Drive](https://rclone.org/drive/) · [Foro de rclone: Error 403 User rate limit exceeded](https://forum.rclone.org/t/error-googleapi-error-403-user-rate-limit-exceeded-userratelimitexceeded/41956)

---

**Guías relacionadas:**

- [Crear trabajos Sync](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Programación de trabajos y ejecución automatizada](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution)
- [¿Google Drive lento o con 403 en rclone? Probablemente sea tu ID de cliente](https://rcloneview.com/support/blog/google-drive-slow-with-rclone-shared-client-id-fix-rcloneview)
- [Copia de seguridad 3-2-1 en casa: un NAS más una nube, configurado desde tu escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)
- [Notificaciones de trabajos por correo SMTP — mantente al tanto del estado de la sincronización](https://rcloneview.com/support/blog/email-smtp-job-notifications-rcloneview)

<CloudSupportGrid />
