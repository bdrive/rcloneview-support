---
slug: android-auto-sync-phone-folder-to-cloud-schedule-rcloneview
title: "Sincroniza una carpeta de Android con la nube automáticamente y con horario — OneDrive, Google Drive o tu NAS"
authors:
  - steve
description: "Sincroniza una carpeta de Android con la nube automáticamente y con horario: configura en RcloneView Mobile un trabajo diario o semanal hacia OneDrive, Google Drive o tu NAS."
keywords:
  - Sincroniza una carpeta de Android con la nube automáticamente y con horario
  - sincronizar carpeta de Android con la nube
  - sincronizar automáticamente carpeta de Android con OneDrive
  - sincronizar automáticamente carpeta de Android con Google Drive
  - sincronizar carpeta del teléfono con Synology NAS
  - sincronización programada de carpetas Android
  - copia de seguridad automática diaria de carpeta Android
  - rclone sync en Android
  - permiso Alarmas y recordatorios Android
  - trabajo de sincronización RcloneView Mobile
tags:
  - RcloneView
  - android
  - mobile
  - cloud-sync
  - automation
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Sincroniza una carpeta de Android con la nube automáticamente y con horario — OneDrive, Google Drive o tu NAS

:::tip[Respuesta rápida]

- En RcloneView Mobile, crea un trabajo de Sync (PLUS) desde una carpeta de **My device** hacia tu nube y pon **When to run?** en **Run automatically** (PLUS), cada día o cada semana a la hora que elijas.
- Seis pasos. Android debe permitir tres cosas: «All files access», «Alarms & reminders» y un uso de batería que no sea «Restricted».
- Conectar la nube y subir archivos a mano es gratis. Los trabajos de Sync y su programación necesitan PLUS.
- Consigue la app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile)

:::

Las grabaciones de voz, los recibos escaneados o las exportaciones de apps se acumulan en una carpeta de tu teléfono Android. La copia de la galería los ignora porque no son fotos. Quieres esa carpeta en tu propia nube cada noche, sin mantener un servidor y sin tener que acordarte.

<!-- truncate -->

## Antes de empezar

- Un teléfono con Android 7.0 o posterior, y RcloneView Mobile 1.2.0 o posterior.
- Una cuenta de OneDrive o Google Drive, o un NAS que ofrezca SMB, SFTP o WebDAV.
- Una licencia PLUS. Es la misma licencia que la de RcloneView Desktop.
- El nombre de la carpeta, por ejemplo `Recordings` o `Documents/Receipts`.
- Una hora en la que el teléfono suela estar encendido, en casa y cargando. Los ejemplos usan las 22:00.

Para el carrete de la cámara, usa mejor Media Backup (PLUS). Está hecho para fotos y vídeos y no necesita un trabajo de carpeta: [Copia de seguridad de las fotos de Android en OneDrive](https://rcloneview.com/support/blog/back-up-android-photos-to-onedrive-free-up-space-rcloneview).

## Configúralo

### Paso 1 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile). Ese es el nombre de RcloneView Mobile en la tienda.
2. Abre **Settings**, luego License Management, y toca **Register license**. Escribe tu correo y la clave de 16 caracteres.
3. Si RcloneView Desktop ya tiene PLUS, usa en su lugar **Import QR from desktop**. La licencia y tus conexiones a la nube llegan juntas, y puedes saltarte el paso 2.

Ahora deberías ver el estado de tu licencia en **Settings**.

### Paso 2 — Añade la nube

1. En la pestaña **Home**, toca **+** para abrir **Add a cloud**.
2. Elige adónde debe ir la carpeta:
   - **OneDrive o Google Drive:** toca la tarjeta, ponle un nombre e inicia sesión en la página que se abre dentro de la app.
   - **NAS:** en «File Servers», toca SMB, SFTP o WebDAV y escribe la dirección, el usuario y la contraseña. [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav) y [SFTP](https://rcloneview.com/support/howto/remote-storage-connection-settings/sftp) explican qué significa cada campo.

Ahora deberías ver la nube en «My clouds». Tócala una vez para comprobar que se cargan sus carpetas.

### Paso 3 — Da a la app acceso a tu carpeta

1. En **Home**, toca **My device**.
2. Cuando la app pida «All files access», continúa a la página de ajustes de Android y actívalo para RcloneView.
3. Vuelve y busca tu carpeta.

Ahora deberías ver el almacenamiento compartido del teléfono, con carpetas como Documents y Download. Sin este permiso, un trabajo no puede leer una carpeta del teléfono.

## Crea el trabajo programado

### Paso 4 — Elige origen, destino y operación

1. Abre la pestaña **Sync** y toca **+**. Se abren las pantallas de **New Sync job** (PLUS).
2. **Elige el origen:** toca **My device** y abre la carpeta, por ejemplo `Recordings`.
3. **Elige el destino:** toca tu nube y abre una carpeta creada para este trabajo, por ejemplo `Phone/Recordings`.
4. **Elige la operación:** selecciona **Backup**.

Las dos operaciones tratan los borrados de forma distinta:

| | Backup | Sync |
|---|---|---|
| Archivos nuevos y modificados en el teléfono | Se copian a la nube | Se copian a la nube |
| Archivos que borras en el teléfono | Se quedan en la nube | **Se eliminan de la nube** |
| Elígelo cuando | Quieres vaciar el teléfono más adelante y conservar los archivos | La carpeta de la nube debe coincidir exactamente con el teléfono |

Nadie vigila un trabajo automático, así que **Backup** es la opción más segura. Ambas van en un solo sentido, del origen al destino. La app no tiene sincronización bidireccional.

### Paso 5 — Define el horario

1. En **When to run?**, toca **Run automatically** (PLUS). «Notify me» es solo un recordatorio que tocas para ejecutar.
2. Elige **Daily** o **Weekly** y fija la hora.
3. Toca **Continue**.

<img src="/support/images/en/captures/ios/sync-new-job-schedule-ios-dark-01.png" alt="New Sync job de RcloneView Mobile, paso 4 de 5, When to run, con Manual only, Notify me y Run automatically; está seleccionado Run automatically con Daily y 22:00" class="img-phone img-center" />

4. En **Conditions + name**, escribe un nombre de trabajo como `Recordings nightly`.
5. Deja **Wi-Fi only** activado para no gastar datos móviles. Activa **Only when charging** si el teléfono se carga a esa hora.
6. Lee el **Summary**: la operación, el origen, el destino y la hora. Toca **Create job**.

<img src="/support/images/en/captures/ios/sync-new-job-conditions-ios-dark-01.png" alt="RcloneView Mobile, paso 5 de 5, Conditions + name, con un nombre de trabajo, Wi-Fi only activado, Only when charging desactivado y un resumen con Backup y Auto, Daily at 22:00" class="img-phone img-center" />

Ahora deberías ver el trabajo en la pestaña **Sync**. Las capturas se hicieron en un iPhone con servidores de demostración como origen y destino; en la tuya aparecen **My device** y tu nube.

### Paso 6 — Permite que Android lo inicie a su hora

Los dos ajustes siguientes deciden si el trabajo arranca solo o no da señales.

1. **Alarms & reminders.** Permítelo para RcloneView. A fecha de diciembre de 2026, la documentación de Android sitúa el interruptor en [Settings > Apps > Special app access > Alarms & reminders](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms). Se introdujo con Android 12 y, desde Android 14, está desactivado de forma predeterminada en la mayoría de las apps recién instaladas. Sin él, recibes una notificación con **Run** en lugar de una ejecución automática.
2. **Uso de batería.** Abre los ajustes de batería de la app y asegúrate de que no esté en **Restricted**. A fecha de diciembre de 2026, la [documentación de Android](https://developer.android.com/topic/performance/background-optimization) dice que este ajuste «impide por completo que una app se ejecute en segundo plano».

Los nombres de los menús varían según el fabricante. Si no encuentras una página, busca su nombre en los ajustes del teléfono.

## Comprueba que funcionó

No esperes a las 22:00 para averiguarlo.

1. En la pestaña **Sync**, abre el trabajo y usa **Preview changes**. Las pestañas ADD, UPDATE y DELETE muestran lo que ocurriría. En un **Backup**, DELETE debería estar vacía.
2. Ejecuta el trabajo ahora. Puedes salir de la app; el trabajo continúa.
3. Abre la carpeta de destino en **Home** y busca tus archivos.
4. A la mañana siguiente, abre **Run history**. La ejecución de la noche debería aparecer en Success, y deberías tener una notificación con el resultado.

<img src="/support/images/en/captures/ios/sync-jobs-list-ios-dark-01.png" alt="Pestaña Sync de RcloneView Mobile con Next auto run a las 22:00 y dos trabajos, uno marcado como Backup con Auto, Daily at 22:00 y otro marcado como Sync con Manual" class="img-phone img-center" />

La tarjeta «Next auto run», en la parte superior de la pestaña **Sync**, muestra qué trabajo empieza a continuación y cuándo.

**Consigue RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Planifica según los límites

- **Una ejecución perdida no se recupera.** Si el teléfono estaba apagado a las 22:00, el trabajo espera a su siguiente hora programada. Ejecútalo a mano si no puedes esperar.
- **Seis horas al día.** A fecha de diciembre de 2026, [Android 15 y posteriores](https://developer.android.com/develop/background-work/services/fgs/timeout) permiten que este tipo de transferencia en segundo plano funcione 6 horas de cada 24. Después, la app avisa con «Stopped at the system's daily limit (6 hours)». Haz a mano una primera copia muy grande, en varias noches si hace falta. Los archivos que ya llegaron y no han cambiado se omiten la próxima vez.
- **Va la carpeta entera.** En el teléfono no hay filtros, así que apunta el trabajo a una carpeta que contenga solo lo que quieres.

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Aparece una notificación con **Run**, pero no se ejecutó nada | «Alarms & reminders» no está permitido | Actívalo (paso 6) |
| No pasa nada a la hora fijada | El uso de batería está en «Restricted» o el teléfono estaba apagado | Cambia el ajuste de batería; ejecuta el trabajo una vez a mano |
| No se puede leer la carpeta de origen | «All files access» está desactivado | Actívalo (paso 3) y ejecuta de nuevo |
| «Stopped at the system's daily limit (6 hours)» | Demasiados datos para un día | Ejecútalo de nuevo al día siguiente o divide la carpeta en dos trabajos |
| El trabajo del NAS falla fuera de casa | La dirección del NAS solo funciona en tu red doméstica | Elige una hora en la que estés en casa |
| Aparece «Re-authenticate» en la nube | El inicio de sesión caducó | Tócalo e inicia sesión de nuevo |

## Preguntas frecuentes

**¿Funciona igual en un iPhone?** No. En el iPhone, iOS decide cuándo se ejecuta un trabajo automático, así que no hay una hora exacta, y si no puede ejecutarse en una hora recibes una notificación para tocar. Allí, «My device» es solo la carpeta propia de la app.

**¿Puede un solo trabajo enviar la carpeta a dos nubes?** Crea dos trabajos con el mismo origen, uno por nube, y ponles horas distintas.

**¿Pasan mis archivos por vuestro servidor?** No. La app se comunica directamente con tu nube o NAS, sea cual sea de sus 68 nubes la que uses, y no hay cuenta de RcloneView.

## Qué es gratis y qué necesita PLUS

- Añadir nubes, a mano o por QR desde RcloneView Desktop: gratis.
- Explorar **My device** y tus nubes, y subir archivos a mano: gratis.
- La pestaña **Transfers** con **Retry**: gratis.
- Trabajos de Sync, **Preview changes** y **Run automatically**: PLUS.
- Media Backup: PLUS.

En Android, activa PLUS con una clave de licencia o con la importación por QR desde RcloneView Desktop. En el iPhone es una compra dentro de la app. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Ahora una carpeta sale del teléfono cada noche. Haz lo mismo con tus fotos: [Copia de seguridad automática de las fotos de Android en un Synology NAS](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview). Si también usas RcloneView Desktop, un solo QR importa todos sus remotos al teléfono, y una licencia PLUS cubre las dos apps.

**Consigue RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Android: programar alarmas exactas está denegado de forma predeterminada](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) · [Android: optimización en segundo plano](https://developer.android.com/topic/performance/background-optimization) · [Android: tiempos límite de los servicios en primer plano](https://developer.android.com/develop/background-work/services/fgs/timeout)

---

**Guías relacionadas:**

- [WebDAV](https://rcloneview.com/support/howto/remote-storage-connection-settings/webdav)
- [Integración sencilla de Synology NAS con RcloneView](https://rcloneview.com/support/tutorials/synology-nas-cloud-transfer)
- [Copia de seguridad automática de las fotos de Android en un Synology NAS (sin Synology Photos)](https://rcloneview.com/support/blog/back-up-android-photos-to-synology-nas-without-synology-photos-rcloneview)
- [Sube fotos y archivos del teléfono a un NAS o a un bucket S3 (gratis)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [Copy, Sync o Move: ¿cuál borra archivos? (Conceptos básicos de copia en la nube)](https://rcloneview.com/support/blog/copy-vs-sync-vs-move-cloud-files-explained-rcloneview)

<CloudSupportGrid />
