---
slug: upload-drone-footage-on-hotel-wifi-job-retries-rcloneview
title: "¿Subes material de dron o GoPro con el Wi-Fi del hotel? Deja que el trabajo se reintente solo"
authors:
  - robin
description: "Sube material de dron o GoPro con el Wi-Fi del hotel usando un trabajo Copy de RcloneView que se reintenta solo tras un corte. Configura reintentos, espera y una segunda nube."
keywords:
  - subir material de dron o GoPro con el Wi-Fi del hotel
  - subir vídeos de dron a Google Drive
  - subir vídeos de GoPro a la nube durante un viaje
  - la subida falla una y otra vez con el Wi-Fi del hotel
  - reintentar automáticamente una subida fallida a la nube
  - rclone retries-sleep GUI
  - copia de seguridad de la tarjeta SD en SSD y nube
  - flujo de copia de seguridad de vídeos de viaje
  - copiar material a Google Drive y OneDrive
  - reintentos de trabajos en RcloneView
tags:
  - RcloneView
  - feature
  - video-production
  - google-drive
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Subes material de dron o GoPro con el Wi-Fi del hotel? Deja que el trabajo se reintente solo

:::tip[Respuesta rápida]

- Sube con un trabajo Copy guardado en lugar de arrastrar archivos. En RcloneView 1.7 o posterior, un trabajo que falla vuelve a ejecutarse solo, omite los clips ya copiados y envía el resto.
- 5 pasos, sin terminal: tarjeta a SSD, conectar la nube, crear el trabajo Copy, ajustar los reintentos y la espera entre ellos, ejecutarlo. Ten a mano un SSD portátil y tus datos de acceso a la nube.
- Los trabajos Copy, los reintentos, un segundo destino en la nube, Dry Run y Job History son gratis. Iniciar la subida a una hora fija necesita Job Scheduling (PLUS).

:::

Vuelves de un día de vuelo con las tarjetas llenas, un portátil y una conexión que se corta cada vez que el edificio se llena. Inicias la subida, te vas a dormir y te despiertas con un trabajo que falló a la hora de empezar. Mientras tanto, la grabación de mañana necesita esas tarjetas vacías.

<!-- truncate -->

## Novedades

Desde la versión 1.7, RcloneView en Windows, macOS y Linux vuelve a ejecutar por su cuenta un trabajo Sync o Copy que ha fallado. El ajuste es **Retry the entire operation if it fails this many times** y se aplica aunque nunca lo toques, con un valor predeterminado de 3. Mientras el trabajo espera el siguiente intento, muestra `Retrying in {n}s`.

El campo ya existía en versiones anteriores, pero allí no hacía nada, así que actualiza primero. Los reintentos no se aplican a la sincronización bidireccional.

Cada intento omite los clips que llegaron completos. Un clip que se cortó se envía otra vez desde el principio, no desde donde se detuvo.

## Antes de empezar

- **RcloneView 1.7 o posterior** en el portátil.
- **Un SSD portátil** con espacio para el material del día, y un lector de tarjetas.
- **Una cuenta de Google Drive o OneDrive** con suficiente espacio libre. Conéctala antes del viaje si puedes.
- **Corriente y sin suspensión.** Un portátil suspendido no sube nada, así que enchúfalo y desactiva la suspensión automática durante la noche.

No formatees ninguna tarjeta hasta haber comprobado el paso 1.

## Paso 1 — Copia la tarjeta al SSD y compruébala

1. Inserta la tarjeta y conecta el SSD. En RcloneView, abre en el panel izquierdo la carpeta de grabaciones de la tarjeta.
2. En el panel derecho, abre el SSD y crea una carpeta para ese día, por ejemplo `Footage/2027-01-01-coast`.
3. Selecciona los clips a la izquierda, haz clic derecho y elige **Copy**; después haz clic derecho en el panel derecho y elige **Paste**. No los arrastres: la tarjeta y el SSD pertenecen ambos a tu disco local, y arrastrar dentro de un mismo almacenamiento mueve los archivos fuera de la tarjeta.
4. Cuando la pestaña **Transfer** muestre la copia como terminada, haz clic en **Compare** en la pestaña **Home**. La opción **Use hashes for comparison** comprueba el contenido en lugar del tamaño.
5. Activa **Show left-only files** y **Show different files**.

Ahora no deberías ver ningún archivo en la lista, lo que significa que todos los clips de la tarjeta están en el SSD. En un Mac, si el SSD no aparece, ve a `/Volumes` ([guía](https://rcloneview.com/support/howto/FAQ/set-external-ssd-as-destination-macos)).

## Paso 2 — Conecta Google Drive o OneDrive

1. En la pestaña **Remote**, haz clic en **New Remote** y selecciona **Google Drive** o **Microsoft OneDrive**.
2. Introduce un nombre, como `TripDrive`, y guarda.
3. Inicia sesión en la página que se abre en el navegador y permite el acceso.

Ahora deberías ver las carpetas de la nube en un panel del explorador. La [guía de inicio de sesión automático](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login) tiene los detalles.

Con Google Drive, RcloneView muestra un aviso si el remoto no tiene un ID de cliente propio, porque el compartido de rclone puede ser lento o devolver un error 403. Antes del viaje, [crea el tuyo](https://rcloneview.com/support/howto/remote-storage-connection-settings/google-drive-own-client-id).

## Paso 3 — Crea el trabajo Copy

Elige **Copy**, no **Sync**. Sync hace que el destino coincida con el origen, así que, cuando vacíes el SSD para el próximo viaje, un Sync borraría los mismos clips de la nube. Copy solo añade y actualiza.

1. Abre la carpeta `Footage` del SSD a la izquierda y la carpeta de la nube para el viaje a la derecha. Así el mismo trabajo recogerá también el material de mañana.
2. En la pestaña **Home**, haz clic en **Copy**.
3. En **Configure Storage**, comprueba **Source** y **Destination**.
4. Opcional: haz clic en **Add Destination** y elige una carpeta en una segunda nube. Es gratis, pero cada clip se sube entonces una vez por nube. Con una conexión débil, termina primero una nube y añade la otra en casa.

<img src="/support/images/en/captures/windows/job-create-dryrun-win-dark-01.png" alt="Cuadro de diálogo Sync de RcloneView en Windows en el paso 1 Configure Storage, con las filas Source y Destination, los botones de carpeta y el botón Add Destination" class="img-large img-center" />

La captura muestra el cuadro de diálogo Sync con dos carpetas en la nube. En tu trabajo Copy, **Source** es la carpeta del SSD.

## Paso 4 — Ajusta los reintentos y la espera

1. Haz clic en **Next** para abrir **Advanced Settings** y baja hasta **Error control**.
2. En **Retry the entire operation if it fails this many times**, escribe `10` para una noche con mal Wi-Fi. Si el campo está vacío, se usa el valor predeterminado de rclone, 3.
3. En **Custom Flags**, añade una pausa entre intentos:

```
--retries-sleep 2m
```

4. Más arriba en la misma página, baja **Number of file transfers** a `1` o `2`. Así hay menos clips en tránsito cuando se corta la conexión y menos clips vuelven a empezar.
5. Haz clic en **Save to Jobs** y pon nombre al trabajo, por ejemplo `trip-upload` (solo letras, números, `-` y `_`).

<img src="/support/images/en/captures/macos/job-retries-mac-dark-01.png" alt="Advanced Settings de RcloneView en macOS, desplazado hasta Error control, con el campo Retry the entire operation if it fails this many times mostrando el valor predeterminado 3 de rclone y el cuadro Custom Flags debajo" class="img-large img-center" />

De forma predeterminada, rclone no deja ninguna pausa entre intentos ([documentación de rclone](https://rclone.org/docs/#retries-int), a enero de 2027), así que un corte breve puede gastarlos todos de golpe. Dos minutos dan tiempo a que vuelva la conexión.

Ahora deberías ver `trip-upload` en **Job Manager**. Los demás campos se explican en [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs).

## Paso 5 — Previsualiza, ejecuta y déjalo trabajar

1. En **Job Manager**, selecciona el trabajo y haz clic en **Dry run**. La vista previa lista los clips que se copiarían, así que una carpeta equivocada se descubre ahora y no por la mañana.
2. Haz clic en **Run** en la vista previa.
3. Abre la pestaña **Transfer** en la parte inferior y comprueba que el primer clip avanza.

Ahora deberías ver el progreso, el número de archivos y el tamaño. Tras un intento fallido, indica `Retrying in {n}s`. No lo toques: la ✕ de al lado cancela toda la ejecución.

## Comprueba que funcionó

1. Por la mañana, abre **Job Manager** y haz clic en el icono **History** junto al trabajo. **Status** debería ser **Completed**.
2. Abre los detalles de la ejecución. **Changed Items** lista cada clip como **Transferred** o **Failed**.
3. Si el estado es **Errored**, ejecuta el trabajo otra vez. Los clips que ya están en la nube se omiten.
4. Como última comprobación, abre la carpeta del SSD y la de la nube una al lado de la otra y haz clic en **Compare**. Si no hay archivos solo a la izquierda ni archivos diferentes, la subida está completa.

El material del día está ahora en el SSD y en la nube, y la tarjeta se puede formatear.

<RvCta title="Deja que una subida fallida se reintente sola" subtitle="RcloneView vuelve a ejecutar un trabajo Copy fallido tras un corte del Wi-Fi y omite los clips que ya llegaron." bullets={["Los reintentos de trabajos funcionan en 1.7 o posterior", "Dos nubes con un solo trabajo Copy", "Job Scheduling para subidas nocturnas (PLUS)"]} downloadUrl="https://rcloneview.com/src/download.html?utm_content=mid" />

## Ir más allá

- **Empieza cuando la red esté tranquila.** Con Job Scheduling (PLUS — incluido en la prueba gratuita de 14 días), haz clic en **Edit Job**, ve al paso **Scheduling**, activa **Enable schedule**, elige **Simple** y **Every day** y escoge una hora tranquila. RcloneView debe estar en ejecución a esa hora. Consulta la [guía de programación](https://rcloneview.com/support/howto/rcloneview-advanced/job-scheduling-and-execution).
- **Recibe el resultado en el móvil.** Remote Control (PLUS) envía mensajes de estado de los trabajos a Telegram, Slack o Discord. Consulta la [guía de Telegram](https://rcloneview.com/support/tutorials/telegram-remote-control).

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Todos los intentos fallan en pocos minutos | El Wi-Fi quiere que vuelvas a iniciar sesión en su página web | Abre un navegador, inicia sesión y ejecuta el trabajo otra vez |
| El trabajo termina en **Errored** aunque hay reintentos configurados | El corte duró más que todos los intentos y pausas juntos | Aumenta el número de reintentos o `--retries-sleep` y ejecútalo otra vez |
| El mismo clip grande vuelve a empezar cada vez | La conexión nunca aguanta lo suficiente para ese archivo | Pon **Number of file transfers** en `1`, o deja ese clip para una conexión mejor |
| «Google Drive daily upload limit reached» | Google permite subir 750 GB por usuario en 24 horas ([Google](https://support.google.com/a/answer/172541), a enero de 2027) | RcloneView detiene el trabajo. Ejecútalo otra vez [cuando se renueve el límite](https://rcloneview.com/support/blog/google-drive-daily-upload-limit-reached-750gb-rcloneview) |

## Preguntas frecuentes

**¿Puedo formatear la tarjeta cuando los clips estén en el SSD?** Puedes, pero entonces el SSD es tu única copia hasta que termine la subida. Si tienes tarjetas de repuesto, usa una nueva al día siguiente y guarda la llena hasta que el trabajo muestre **Completed**.

## Qué es gratis y qué necesita PLUS

- Trabajos Copy, reintentos de trabajos y flags personalizados: gratis
- Un segundo destino en el mismo trabajo (1:N): gratis
- Dry Run, Job History y Folder Compare: gratis
- Job Scheduling: PLUS
- Remote Control (Telegram, Slack, Discord): PLUS

Las funciones PLUS están incluidas en la prueba gratuita de 14 días. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando el material esté en la nube, puedes [enviarlo al Google Drive de tu editor](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview) sin volver a descargarlo.

Para los clips que pasaste al móvil está RcloneView Mobile: gratis puedes explorar y transferir en 68 nubes, y PLUS añade streaming, sincronización, copia de seguridad de fotos y liberación de espacio. Lee [qué hace](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud) o consíguela en [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753).

**[Descargar RcloneView](https://rcloneview.com/src/download.html?utm_content=end)** — gratis en Windows, macOS y Linux.

**Fuentes:** [documentación de rclone: retries](https://rclone.org/docs/#retries-int) · [Ayuda de administración de Google Workspace: límites de almacenamiento y subida](https://support.google.com/a/answer/172541)

---

**Guías relacionadas:**

- [Crear trabajos de sincronización](https://rcloneview.com/support/howto/rcloneview-basic/create-sync-jobs)
- [Ejecutar y gestionar trabajos](https://rcloneview.com/support/howto/rcloneview-basic/execute-manage-job)
- [Envía el material en bruto al Google Drive de tu editor de vídeo sin descargarlo antes](https://rcloneview.com/support/blog/hand-off-footage-to-your-video-editor-cloud-to-cloud-rcloneview)
- [Haz copia de seguridad del material en bruto de tu canal de YouTube en Backblaze B2 o Wasabi cada noche](https://rcloneview.com/support/blog/back-up-youtube-footage-to-backblaze-b2-or-wasabi-on-schedule-rcloneview)
- [Alternativa a la suscripción de GoPro: haz una copia de seguridad de los clips de tu móvil en tu propia nube](https://rcloneview.com/support/blog/gopro-subscription-alternative-back-up-clips-from-phone-to-your-cloud-rcloneview)

<CloudSupportGrid />
