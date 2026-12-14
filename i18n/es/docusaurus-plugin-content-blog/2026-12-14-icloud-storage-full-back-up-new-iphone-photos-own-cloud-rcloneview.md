---
slug: icloud-storage-full-back-up-new-iphone-photos-own-cloud-rcloneview
title: "¿Almacenamiento de iCloud lleno? Haz copia de seguridad de las fotos nuevas del iPhone en tu propia nube — Google Drive, OneDrive o Backblaze B2"
authors:
  - kai
description: "¿Almacenamiento de iCloud lleno? Mantén las fotos nuevas del iPhone respaldadas en Google Drive, OneDrive o Backblaze B2 con RcloneView Mobile en lugar de comprar más espacio de iCloud."
keywords:
  - almacenamiento de iCloud lleno copia de seguridad de fotos nuevas del iPhone en tu propia nube
  - almacenamiento de iCloud lleno las fotos no se suben
  - copia de seguridad de fotos del iPhone en Google Drive en lugar de iCloud
  - copia de seguridad automática de fotos del iPhone en OneDrive
  - copia de seguridad de fotos del iPhone en Backblaze B2
  - alternativa a comprar más almacenamiento de iCloud
  - RcloneView Mobile Media Backup iPhone
  - liberar espacio en iCloud y el iPhone tras la copia
  - copia de seguridad de fotos del iPhone sin iCloud+
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - google-drive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# ¿Almacenamiento de iCloud lleno? Haz copia de seguridad de las fotos nuevas del iPhone en tu propia nube — Google Drive, OneDrive o Backblaze B2

:::tip[Respuesta rápida]

- Cuando iCloud está lleno, las fotos nuevas dejan de subirse a Fotos en iCloud. Apunta **Media Backup** (PLUS) de RcloneView Mobile a una nube que ya tengas, como Google Drive, OneDrive o un bucket de Backblaze B2, y cada foto y vídeo nuevo irá allí.
- Seis pasos en el iPhone, sin ordenador y sin terminal. Más adelante, **Delete backed-up photos from phone** (PLUS) puede eliminar solo las fotos que coinciden con su copia en la nube.
- Ambas funciones necesitan PLUS (sin prueba dentro de la app). Consigue la app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Tu iPhone no deja de avisar de que el almacenamiento de iCloud está lleno, y no quieres otra mejora mensual solo por las fotos. Mientras tanto, ya pagas espacio en otro sitio: OneDrive con un plan de Microsoft 365, un Google Drive con espacio libre o un bucket de Backblaze B2. El objetivo es sencillo: a partir de ahora, las fotos nuevas deben llegar a esa nube de forma segura, sin un ordenador de por medio.

<!-- truncate -->

## Por qué las fotos nuevas están en riesgo ahora mismo

A diciembre de 2026, la página de Apple [Gestionar el almacenamiento de iCloud](https://support.apple.com/en-us/108922) indica que, cuando te quedas sin almacenamiento de iCloud, el dispositivo deja de hacer copias en iCloud y las fotos y vídeos nuevos ya no se suben a Fotos en iCloud. Cada foto que hagas hoy vive solo en el teléfono hasta que otra cosa la copie.

RcloneView Mobile cubre ese hueco. Es una app basada en rclone que se comunica directamente con 68 nubes, sin servidor intermedio y sin cuenta que crear. Este artículo configura la copia de seguridad de las fotos y vídeos de tu iPhone de ahora en adelante. No exporta una biblioteca que ya esté solo en iCloud.

## Antes de empezar

- Un iPhone con iOS 15.0 o posterior, Wi-Fi y un cargador. La primera ejecución sube todo lo que hay en el teléfono, así que tarda un rato.
- Un destino con espacio libre:
  - **Google Drive** u **OneDrive**: inicias sesión en una página que se abre dentro de la app.
  - **Backblaze B2**: necesitas un Application Key ID y una Application Key de tu cuenta de Backblaze; nuestra [guía de Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze) muestra dónde crearlos.
- Una licencia PLUS: una compra dentro de la app en el iPhone, una clave de licencia que ya tengas o la licencia que llega al importar desde RcloneView Desktop.

## Configúralo

### Paso 1 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde el App Store.
2. Compra **Plus Yearly** o **Plus Lifetime** en la app, o registra una clave de licencia que ya tengas.

Ahora deberías ver tu tipo de licencia en el área de cuenta de **Settings** en lugar de "Using RcloneView for free".

### Paso 2 — Conecta la nube que guardará las fotos

1. En la pestaña **Home**, elige **Add manually** y busca tu nube ("Search — S3, SFTP, Drive…").
2. Para Google Drive u OneDrive, inicia sesión y permite el acceso. Para Backblaze B2, pega el key ID y la application key.
3. ¿Ya lo tienes configurado en un ordenador? En RcloneView Desktop haz clic en **Send to Mobile**; luego, en el iPhone, toca **Import from Desktop** → **Start QR Scan** e introduce el PIN de 6 dígitos. Una licencia PLUS de escritorio llega junto con la importación.

Ahora deberías ver la nube en "My clouds". Ábrela una vez para asegurarte de que sus carpetas cargan.

Una nota sobre Google Drive: la app inicia sesión con el cliente de Google compartido de rclone y, a diciembre de 2026, [la documentación de Google Drive de rclone](https://rclone.org/drive/#making-your-own-client-id) indica que ese cliente compartido se va a retirar, así que no cuentes con que el inicio de sesión de Google siga siendo válido a largo plazo. OneDrive o B2 evitan esa cuestión.

### Paso 3 — Abre Media Backup

1. Toca la pestaña **Media Backup** (PLUS).
2. Lee la primera pantalla, toca **Start backup** y permite el acceso a las fotos.

<img src="/support/images/en/captures/ios/media-backup-intro-ios-dark-01.png" alt="Pestaña Media Backup de RcloneView Mobile en el iPhone: Keep your photos and videos safe, con tarjetas sobre cualquier nube, subidas solo por Wi-Fi y no borrar nunca archivos de la nube, y un botón Start backup" class="img-phone img-center" />

Si concedes solo acceso limitado, la app indica "Only the photos you selected will be backed up"; toca **Change selection** para incluir más.

### Paso 4 — Elige adónde van las fotos

1. En "Where do we back up?", toca la nube del paso 2.
2. Escribe una carpeta de copia de seguridad, por ejemplo `media-backup` o `Photos/iPhone`.
3. Comprueba la vista previa de la ruta en la parte inferior y continúa.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Pantalla Where do we back up? de RcloneView Mobile con las nubes conectadas, una seleccionada, la carpeta de copia media-backup y una vista previa de la ruta de destino" class="img-phone img-center" />

En esta lista deberías ver tus propias nubes; la captura muestra servidores de demostración. Un trabajo de copia significa un destino, así que elige la nube en la que más confíes.

### Paso 5 — Define la estructura de carpetas y las reglas

1. En "Folder layout", mantén **Year / Month folders** (el valor predeterminado) para que cada mes tenga su propia carpeta.
2. En "Backup rules", deja **Only on Wi-Fi** activado y **Minimum battery** en 30 % salvo que tengas un motivo para cambiarlos.
3. Se incluyen fotos y vídeos. Activa las capturas de pantalla solo si también las quieres.
4. Toca **Start backup**.

Ahora deberías ver "Looking through your media" y luego un contador que sube a medida que se suben los archivos. Los archivos HEIC llegan como HEIC, sin convertir. De una Live Photo solo se sube la imagen fija.

### Paso 6 — Deja que termine la primera ejecución

En el iPhone, iOS decide cuándo puede trabajar una app en segundo plano, así que la copia en segundo plano solo ocurre de vez en cuando. Mantén RcloneView Mobile abierta y conectada al cargador durante la primera subida; después, las fotos nuevas se irán subiendo cada vez que la app tenga tiempo.

Cuando el contador deje de subir, desplázate a los ajustes de la copia y toca **Run check now**. Deberías ver "All items verified (\{count\})". "Missing files detected" significa que la comprobación encontró elementos que aún no están en la nube y los vuelve a subir: mantén la app abierta con Wi-Fi y repite la comprobación más tarde.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Haz espacio en iCloud y en el iPhone

La copia por sí sola elimina el riesgo, pero no devuelve espacio en iCloud. Si Fotos en iCloud está activado, la [página de almacenamiento](https://support.apple.com/en-us/108922) de Apple indica que eliminar una foto en un dispositivo la elimina en todos los dispositivos con la misma Cuenta de Apple, y que los elementos de "Eliminado" no cuentan para el almacenamiento de iCloud. Por eso el siguiente paso libera espacio en iCloud y en el teléfono a la vez; consulta antes con quien comparta esa Cuenta de Apple.

1. En los ajustes de la copia, toca **Delete backed-up photos from phone** (PLUS).
2. Toca **Start check**. Cada elemento se compara con su copia en la nube y solo se ofrecen las coincidencias exactas.
3. Revisa el resultado y los motivos de lo que queda fuera, y luego toca `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Resultado de la comprobación de RcloneView Mobile en el iPhone: 48 elementos se pueden eliminar, unos 136 MB, fotos agrupadas por mes y todas seleccionadas, y un botón Remove 48 (136 MB)" class="img-phone img-center" />

Atento a "Original is only in iCloud". El original completo de esas fotos no está en el iPhone, así que la app no las toca. Los elementos eliminados normalmente esperan 30 días en el álbum "Eliminado" de la app Fotos, y las copias en la nube nunca se tocan. Una excepción de la misma página de Apple: mientras superes tu límite de almacenamiento de iCloud, las fotos y vídeos que elimines se borran al instante y no pasan a "Eliminado", así que revisa con cuidado la pantalla de resultados antes de tocar Remove.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Copia en segundo plano | Oportunista: iOS elige los momentos | Servicio en primer plano que sigue en ejecución |
| Delete backed-up photos from phone | Disponible | Android 11 o posterior |
| Activar PLUS | Compra en la app, clave de licencia o importación por QR desde Desktop | Una clave de licencia, o importación por QR desde RcloneView Desktop |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| "Media backup is a PLUS feature" | PLUS no está activo en este iPhone | Compra en la app, registra tu clave o importa desde Desktop |
| El contador apenas se mueve en toda la noche | La app estaba cerrada, así que iOS la ejecutó poco tiempo | Abre la app con el cargador y Wi-Fi |
| "Backup hasn't progressed for a day" | Esperando Wi-Fi o batería, o hay elementos que siguen fallando | Revisa las reglas de copia, lee el motivo mostrado y toca **Retry** |
| Google Drive pide volver a iniciar sesión | El inicio de sesión de Google caducó | Toca **Re-authenticate** en la nube |
| La mayoría de las fotos muestran "Original is only in iCloud" | Los originales completos están en iCloud, no en el iPhone | Es lo esperado: se quedan en el teléfono y en iCloud |

## Preguntas frecuentes

**¿Copiará esto mi antigua biblioteca de iCloud a Google Drive?** No. Hace copia de las fotos y vídeos del iPhone. Los elementos cuyo original solo está en iCloud no se eliminan en el paso de limpieza.

**¿Puedo hacer copia en Google Drive y OneDrive a la vez?** No: un trabajo de copia significa un destino. Elige una nube para Media Backup.

## Qué es gratis y qué necesita PLUS

- Añadir Google Drive, OneDrive o Backblaze B2, explorar, subir y descargar archivos: gratis
- Importar desde Desktop por QR: gratis
- Media Backup con la comprobación de integridad: PLUS
- Delete backed-up photos from phone: PLUS

En el iPhone compras PLUS en la app; en Android lo activas con una clave de licencia, o importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Cuando la copia esté en marcha, lee [Libera espacio en el iPhone sin perder fotos](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview) para ver más de cerca el paso de limpieza. Si también usas RcloneView Desktop, puedes importar todos sus remotos con un QR, y una licencia PLUS cubre ambas apps.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Soporte de Apple — Gestionar el almacenamiento de iCloud en tu dispositivo Apple](https://support.apple.com/en-us/108922) · [rclone: Google Drive — Making your own client_id](https://rclone.org/drive/#making-your-own-client-id)

---

**Guías relacionadas:**

- [Backblaze B2](https://rcloneview.com/support/howto/remote-storage-connection-settings/backblaze)
- [Libera espacio en el iPhone sin perder fotos: elimina solo lo verificado en tu nube](https://rcloneview.com/support/blog/free-up-iphone-storage-delete-only-verified-photos-rcloneview)
- [RcloneView Mobile: copia, transmite y sincroniza tu teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [Copia 3-2-1 en casa: un NAS más una nube, configurado desde el escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
