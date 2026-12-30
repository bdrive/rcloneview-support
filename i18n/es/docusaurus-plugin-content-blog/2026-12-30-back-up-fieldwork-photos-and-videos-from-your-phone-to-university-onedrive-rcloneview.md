---
slug: back-up-fieldwork-photos-and-videos-from-your-phone-to-university-onedrive-rcloneview
title: "Haz copia de seguridad automática de las fotos y vídeos de tu trabajo de campo desde el móvil en el OneDrive de tu universidad — y verifícala"
authors:
  - kai
description: "Haz copia de las fotos y vídeos de tu trabajo de campo desde el móvil en el OneDrive de tu universidad con RcloneView Mobile: carpetas por fecha, reglas de Wi-Fi y verificación de integridad."
keywords:
  - copia automática de fotos y vídeos del trabajo de campo desde el móvil en el OneDrive de la universidad
  - copia de seguridad de fotos de trabajo de campo
  - copia de fotos del móvil en el OneDrive de la universidad
  - copia de datos de investigación desde el móvil
  - copia de fotos en OneDrive con cuenta profesional o educativa
  - fotos de campo en carpetas por fecha en la nube
  - verificar la copia de fotos del móvil en OneDrive
  - Need admin approval OneDrive universidad
  - RcloneView Mobile Media Backup
tags:
  - RcloneView
  - mobile
  - backup
  - onedrive
  - university
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Haz copia de seguridad automática de las fotos y vídeos de tu trabajo de campo desde el móvil en el OneDrive de tu universidad — y verifícala

:::tip[Respuesta rápida]

- Apunta **Media Backup** (PLUS), en RcloneView Mobile, a una carpeta del OneDrive de tu universidad. Sube las fotos y vídeos nuevos a carpetas por fecha, y **Check backup integrity** (PLUS) compara el móvil con la nube.
- Cuatro pasos en el móvil, hechos antes de viajar: una cuenta universitaria puede necesitar que el servicio informático apruebe la app. En iPhone, la mayor parte de la subida ocurre con la app abierta.
- Añadir OneDrive y explorarlo es gratis. iPhone: compra dentro de la app. Android: una clave de licencia o la importación por QR desde RcloneView Desktop. [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Fotografías parcelas de muestreo, zanjas, lugares de entrevista o lecturas de instrumentos con el móvil, y durante días el móvil guarda la única copia. Quieres esos archivos en el almacenamiento que ofrece tu universidad, ordenados por fecha para que coincidan con tus notas de campo, y con la prueba de que no falta nada antes de que el móvil vuelva a un bolsillo mojado.

<!-- truncate -->

## Antes de salir al campo

- **Revisa tu plan de gestión de datos.** Que las fotos de campo puedan ir a una nube depende de cómo las clasifique tu institución, así que consulta primero tu plan de gestión de datos o pregunta al equipo de datos de investigación. Ten especial cuidado con las personas identificables y los lugares sensibles: los archivos se suben en su formato original y, en Android, eso incluye la ubicación incrustada.
- **Prueba el inicio de sesión de OneDrive en el campus.** Muchas universidades limitan qué apps pueden conectarse a una cuenta profesional o educativa. Si el servicio informático tiene que aprobarla, mejor saberlo esta semana que en la estación de campo.
- **Ten claro qué se copia.** Media Backup (PLUS) abarca toda la fototeca del móvil, no un solo álbum. Si las fotos personales deben quedar fuera, consulta más abajo "Deja fuera las fotos personales".
- **Planifica aparte las grabaciones de voz.** No son fotos ni vídeos, así que Media Backup las omite. En las FAQ hay una vía manual gratuita.
- **Un móvil** con iOS 15 o posterior, o Android 7.0 o posterior, y una licencia PLUS.

## Configuración

### Paso 1 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde Google Play o el App Store.
2. En iPhone, compra PLUS dentro de la app. En Android, abre **Settings** y usa **Register license** con tu correo y tu clave de licencia, o trae la licencia con una importación por QR desde RcloneView Desktop.

Ahora deberías ver el estado de tu licencia en **Settings** en lugar de "Using RcloneView for free".

### Paso 2 — Conecta el OneDrive de tu universidad

1. Toca **Add manually** y busca `OneDrive` en el selector **Add a cloud**.
2. Ponle un nombre que no puedas confundir con el de una cuenta privada, por ejemplo `Uni OneDrive`.
3. Inicia sesión con tu dirección universitaria en la página de Microsoft que se abre en la app y completa la verificación habitual de tu institución.

Ahora deberías ver `Uni OneDrive` en "My clouds", en la pestaña **Home**. Ábrelo y comprueba que reconoces las carpetas.

Si en su lugar Microsoft muestra "Need admin approval" o "Approval required", detente ahí. Tu universidad decide qué apps pueden permitir los usuarios, como explica la [descripción general del consentimiento](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview) de Microsoft (a diciembre de 2026), y ningún ajuste de la app lo cambia. Envía al servicio informático una captura junto con [esta explicación del mensaje](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview). Si lo rechazan, pregunta qué almacenamiento admiten: la app se comunica directamente con 68 nubes, incluidos Google Drive y servidores SFTP como una máquina del laboratorio.

### Paso 3 — Elige la carpeta y la organización por fecha

1. Abre la pestaña **Media Backup**, recorre la introducción y permite el acceso a tus fotos y vídeos.
2. En "Where do we back up?", selecciona `Uni OneDrive`.
3. En **Backup folder path**, escribe una carpeta del proyecto como `Fieldwork/phone-photos`, o toca **Browse folders** para elegir una. Toca **Continue**.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Pantalla Where do we back up? de RcloneView Mobile con un remoto WebDAV de demostración seleccionado, otros tres remotos de demostración, el campo Backup folder path con el valor media-backup, Browse folders, una vista previa de la ruta y el botón Continue" class="img-phone img-center" />

La vista previa bajo el campo de la ruta muestra dónde irán los archivos, con tu remoto en lugar de los de demostración de la captura. La app tiene un único destino de copia, así que elige la cuenta que deba guardar el registro del proyecto.

4. En "Folder layout", elige **Year / Month / Day folders** y toca **Continue**.

Ahora deberías ver la pantalla "Backup rules". Con una carpeta por día, es rápido emparejar las fotos con una página fechada del cuaderno.

### Paso 4 — Define las reglas y empieza

1. En "Backup rules", deja **Only on Wi-Fi** activado (el valor predeterminado) si los datos móviles son escasos o caros.
2. Ajusta **Minimum battery**. El valor predeterminado es 30 %; súbelo si el móvil es también tu GPS.
3. Deja activados **Photos** y **Videos**. Activa **Screenshots** solo si capturas así lecturas de apps o mapas.
4. Toca **Start backup**.

<img src="/support/images/en/captures/ios/media-backup-rules-ios-dark-01.png" alt="Pantalla Backup rules de RcloneView Mobile con Only on Wi-Fi activado, Minimum battery 30 %, Photos y Videos activados, Screenshots desactivado y el botón Start backup" class="img-phone img-center" />

Ahora deberías ver "Looking through your media", seguido del progreso de la subida. Las fotos existentes están incluidas, así que deja que esta primera ejecución termine en casa y que para el viaje solo queden los archivos nuevos.

## En el campo

Cuenta con que la copia tendrá que esperar. Con una conexión irregular se pausa y continúa cuando se cumplen las reglas, y puede que no termine hasta que vuelvas a la ciudad. Hasta que se supere la comprobación de más abajo, trata el móvil como la única copia.

- **Cada noche:** conéctate al Wi-Fi de la estación o del albergue, enchufa el móvil y abre la app.
- **En iPhone:** deja la app abierta mientras sube archivos. iOS decide cuándo pueden trabajar las apps en segundo plano.
- **En Android:** pon el uso de batería de la app en **Unrestricted** para que el gestor de batería del móvil no detenga la copia.
- **Tras varios días sin conexión:** puede que veas "Backup hasn't progressed for a day". Es un recordatorio, no una pérdida de datos.

## Comprueba que ha funcionado

1. En la pestaña **Media Backup**, confirma que **Pending** y **Errors** están a 0.
2. En la misma pestaña, toca **Check backup integrity** (PLUS). La app compara los archivos multimedia del móvil con la nube. La misma comprobación está en "Backup settings" como **Run check now**.
3. En la pestaña **Home**, abre `Uni OneDrive` y mira la carpeta de un día que recuerdes.

<img src="/support/images/en/captures/ios/backup-integrity-check-ios-dark-01.png" alt="Pantalla Media backup de RcloneView Mobile tras una comprobación de integridad: 48 de 48 elementos completados, Pending 0, Errors 0 y el mensaje All items verified (48)" class="img-phone img-center" />

Ahora deberías ver "All items verified" con tu número de elementos. Si aparece "Missing files detected", la app vuelve a subir esos elementos; sigue conectado al Wi-Fi y repite la comprobación después. En proyectos largos, activa **Monthly auto check** en "Backup settings".

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Deja fuera las fotos personales

- **iPhone:** cuando iOS pida acceso a las fotos, permite solo las seleccionadas. La app indicará entonces "Only the photos you selected will be backed up", y con **Change selection** añades más. Tendrás que añadir tú las fotos de campo de cada día.
- **En ambos móviles:** usa **Exclude from backup** en los elementos concretos que no quieras subir.
- **Dispositivo dedicado:** con un móvil de proyecto sin nada privado, el problema no se plantea.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Copia en segundo plano | Cuando iOS lo permite; la mayor parte de la subida ocurre con la app abierta | Sigue en marcha; en algunos móviles necesita el uso de batería en **Unrestricted** |
| Live Photos | Solo se copia la imagen fija | — |
| Cómo obtener PLUS | Compra dentro de la app | Clave de licencia o importación por QR desde RcloneView Desktop |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| "Need admin approval" al iniciar sesión | La universidad limita qué apps pueden conectarse | Pide al servicio informático que la apruebe o usa un almacenamiento que admitan |
| No se sube nada en el campamento | No hay Wi-Fi, o la batería está por debajo de tu mínimo | Carga el móvil y conéctate a un Wi-Fi. Desactiva **Only on Wi-Fi** solo si tu tarifa de datos lo cubre |
| La subida se detiene con un mensaje de inicio de sesión | La sesión de la universidad caducó | Toca **Re-authenticate** y vuelve a iniciar sesión |
| Elementos en **Errors** | Se cortó la conexión, o la nube rechazó el archivo | Lee el motivo que aparece y toca **Retry** |

## FAQ

**¿Cómo hago copia de las grabaciones de entrevistas?** Guárdalas o expórtalas a los archivos del móvil, abre la carpeta del proyecto en `Uni OneDrive` desde la pestaña **Home** y súbelas con **Files**. Es gratis, pero manual.

**Si borro una foto del móvil, ¿desaparece de OneDrive?** No. La app indica "We never delete cloud files".

**¿Basta con una copia en OneDrive?** No para datos que no puedas volver a recoger. Guarda una segunda copia en algún sitio que no dependa de la misma cuenta, como un servidor del laboratorio u otra nube; el enlace de "Siguiente paso" muestra una forma de hacerlo.

## Qué es gratis y qué necesita PLUS

- Añadir OneDrive, explorarlo y subir archivos a mano: gratis
- Media Backup: PLUS
- Check backup integrity: PLUS

iPhone: PLUS es una compra dentro de la app. Android: una clave de licencia o la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

De vuelta en tu escritorio, haz la segunda copia: [copia externa de datos de investigación verificada con sumas de comprobación](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview). Si allí usas RcloneView Desktop, un QR lleva todos sus remotos al móvil, y una licencia PLUS sirve para las dos apps.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Microsoft: consentimiento de usuario y de administrador](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)

---

**Guías relacionadas:**

- [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["Need admin approval" al conectar OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)
- [Copia externa de datos de investigación verificada con sumas de comprobación](https://rcloneview.com/support/blog/back-up-research-data-offsite-to-s3-or-b2-and-verify-with-checksums-rcloneview)
- [Copiar archivos de un HPC universitario o un servidor de laboratorio sin línea de comandos](https://rcloneview.com/support/blog/copy-files-from-a-university-hpc-or-lab-server-without-the-command-line-rcloneview)

<CloudSupportGrid />
