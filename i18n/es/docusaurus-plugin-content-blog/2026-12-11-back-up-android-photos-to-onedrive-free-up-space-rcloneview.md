---
slug: back-up-android-photos-to-onedrive-free-up-space-rcloneview
title: "Haz una copia de seguridad de las fotos de Android en OneDrive y libera espacio del teléfono con seguridad — solo se eliminan las copias verificadas"
authors:
  - casey
description: "Haz una copia de seguridad de las fotos de Android en OneDrive con RcloneView Mobile, comprueba cada elemento y libera espacio con seguridad: solo se eliminan las fotos que coinciden con su copia en OneDrive."
keywords:
  - Haz una copia de seguridad de las fotos de Android en OneDrive y libera espacio del teléfono con seguridad
  - copia de seguridad de fotos de Android en OneDrive
  - liberar espacio del teléfono tras la copia Android
  - borrar del teléfono fotos ya copiadas con seguridad
  - app de copia de seguridad de fotos Android OneDrive
  - RcloneView Mobile Free up space
  - RcloneView Mobile Media Backup OneDrive
  - Android 11 liberar espacio fotos
  - almacenamiento del teléfono lleno fotos OneDrive
tags:
  - RcloneView
  - mobile
  - android
  - onedrive
  - backup
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Haz una copia de seguridad de las fotos de Android en OneDrive y libera espacio del teléfono con seguridad — solo se eliminan las copias verificadas

:::tip[Respuesta rápida]

- **Media Backup** (PLUS) de RcloneView Mobile copia las fotos y vídeos de tu Android a una carpeta de OneDrive. Después, **Free up space** (PLUS) quita del teléfono solo los elementos que coinciden con su copia en OneDrive y los deja en la papelera durante 30 días.
- Siete pasos, todos en el teléfono: activar PLUS, añadir OneDrive, ejecutar la copia de seguridad, ejecutar la comprobación de integridad y luego la comprobación de espacio y la eliminación. Free up space necesita Android 11 o posterior.
- Añadir OneDrive y explorarlo es gratis. Media Backup y Free up space son PLUS; en Android se activan con una clave de licencia o con la importación por QR desde RcloneView Desktop.

:::

El teléfono te avisa de que el almacenamiento está casi lleno, la mayor parte es el carrete de la cámara y ya pagas OneDrive con Microsoft 365. Quieres las fotos primero en OneDrive y después fuera del teléfono, sin servidor que mantener y sin el riesgo de borrar una foto que nunca llegó a la nube.

<!-- truncate -->

## Antes de empezar

- Un teléfono Android. Media Backup (PLUS) funciona en Android 7.0 o posterior; Free up space (PLUS) necesita Android 11 o posterior.
- Una cuenta de OneDrive (personal o del trabajo) con espacio para el carrete, y sus datos de inicio de sesión.
- Una licencia PLUS para ambas funciones. La app no tiene prueba integrada.
- Tiempo y batería para la primera ejecución: sube toda la biblioteca, así que empiézala con wifi y el cargador conectado.

RcloneView Mobile se comunica directamente con OneDrive, una de las 68 nubes que admite. Nada se ejecuta entre el teléfono y Microsoft, y no hay ninguna cuenta de RcloneView que crear.

## Configúralo

### Paso 1 — Instala la app y activa PLUS

1. Instala **RcloneView: Photo Backup** desde Google Play.
2. Abre **Settings**, luego License Management, y toca **Register license**. Escribe tu correo y la clave de 16 caracteres.

Ahora deberías ver «Lifetime License» o «Subscription · until \{date\}» en **Settings**, no «Using RcloneView for free». Si RcloneView Desktop ya tiene PLUS, la importación por QR del paso 2 trae la licencia consigo y puedes saltarte este paso.

### Paso 2 — Añade OneDrive

Elige una de dos formas:

1. **Desde el teléfono:** toca **Add manually**, busca `OneDrive` en «Add a cloud» e inicia sesión en Microsoft en la página que se abre dentro de la app.
2. **Desde RcloneView Desktop:** si OneDrive ya es un remoto allí ([cómo añadirlo](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)), haz clic en **Send to Mobile** en la pestaña **Remote** del escritorio. En el teléfono, toca **Import from Desktop** → **Start QR Scan**, escribe el PIN de 6 dígitos y luego **Import**. El QR caduca a los 60 segundos.

Ahora deberías ver OneDrive en «My clouds» en la pestaña **Home**. Ábrelo una vez para confirmar que el inicio de sesión funciona.

### Paso 3 — Elige la carpeta de OneDrive

1. Abre la pestaña **Media Backup**, recorre la introducción y permite el acceso a fotos y vídeos.
2. En «Where do we back up?», selecciona tu remoto de OneDrive.
3. Define una carpeta de copia como `Pictures/phone-backup`, para que la copia quede separada de lo que otros dispositivos guardan en OneDrive.

Ahora deberías ver OneDrive seleccionado y la ruta completa en la vista previa.

<img src="/support/images/en/captures/ios/media-backup-destination-ios-dark-01.png" alt="Pantalla Where do we back up? de RcloneView Mobile con el remoto de demostración Home NAS WebDAV seleccionado, otros remotos de demostración en la lista, media-backup como carpeta de copia y la vista previa de la ruta de destino" class="img-phone img-center" />

La captura se hizo en un iPhone con remotos de demostración; en tu lista aparece OneDrive. Un teléfono hace copia en un único destino.

### Paso 4 — Elige la organización y las reglas, y empieza

1. En «Folder layout», deja **Year / Month folders** (recomendado).
2. En «Backup rules», deja **Only on Wi-Fi** activado y **Minimum battery** en 30 %. Mantén **Photos** y **Videos** activados.
3. Toca **Start backup**.

Ahora deberías ver «Looking through your media» y luego el contador de subida. Los archivos llegan en su formato original: HEIC sigue siendo HEIC y las parejas RAW+JPG se suben las dos.

Deja la app funcionando en segundo plano. Android la mantiene activa como servicio en primer plano, pero el ahorro de batería de algunos fabricantes la detiene: pon el uso de batería de la app en **Unrestricted** cuando la app lo sugiera.

## Comprueba que funcionó

No liberes espacio hasta que esta comprobación pase.

1. En la pestaña **Media Backup**, espera a que el contador muestre todo terminado con 0 errores.
2. En «Check backup integrity», toca **Run check now**. La app compara los archivos del teléfono con la copia de OneDrive y vuelve a subir lo que falte.
3. Abre OneDrive en la pestaña **Home** y entra en la carpeta de este mes.

Ahora deberías ver «All items verified (\{count\})». «Missing files detected» significa que la comprobación encontró huecos y los está subiendo; vuelve a ejecutarla cuando termine.

<img src="/support/images/en/captures/ios/media-backup-done-ios-dark-01.png" alt="Media Backup de RcloneView Mobile terminado: DONE 48/48 items con Done 48, Pending 0 y Errors 0, las reglas de copia y la tarjeta Check backup integrity" class="img-phone img-center" />

Activa también **Monthly auto check**, para que la comparación se repita sola.

**Consigue RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Libera espacio en el teléfono

### Paso 5 — Ejecuta la comprobación de espacio

1. En la pestaña **Media Backup**, abre **Delete backed-up photos from phone**.
2. Toca **Start check**.

La app vuelve a comparar cada foto y vídeo con su copia en OneDrive, por el hash de la nube, el tamaño y la suma de comprobación registrada al subir. Solo los elementos que superan la comprobación se ofrecen para eliminar.

### Paso 6 — Revisa lo que se eliminará

1. Lee el resumen: cuántos elementos se pueden eliminar y cuánto espacio ocupan.
2. Revisa los elementos excluidos y sus motivos, por ejemplo «Edited — the original wasn't backed up» o «Saved with another original (such as RAW) that wasn't backed up». Esos se quedan en el teléfono.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Revisión para liberar espacio en RcloneView Mobile: 48 items can be removed, unos 136 MB, la línea de verificación Verified by cloud hash 0 · by size 48, una cuadrícula mensual de fotos seleccionadas y el botón Remove 48 (136 MB)" class="img-phone img-center" />

La línea «Verified by cloud hash … · by size …» indica cómo se comparó cada elemento. La captura (hecha en un iPhone) procede de un servidor de demostración que no informa de hash, así que allí los 48 elementos se compararon por tamaño.

### Paso 7 — Elimina y conserva la red de seguridad

1. Toca `Remove {count} ({size})`.

Ahora deberías ver que aumenta el espacio libre del teléfono. Los elementos eliminados van a la papelera del sistema de Android y a la **Trash** propia de la app, y se pueden recuperar durante 30 días. Las copias de OneDrive nunca se tocan.

## iPhone y Android

| | Android | iPhone |
|---|---|---|
| Free up space | Android 11 o posterior | Disponible; con Fotos de iCloud activado, el borrado llega también a tus otros dispositivos Apple |
| Adónde van los elementos eliminados | Papelera del sistema y **Trash** de la app, 30 días | «Eliminado recientemente», 30 días |
| Copia en segundo plano | Servicio en primer plano; uso de batería **Unrestricted** | iOS decide cuándo se ejecuta la app; la mayor parte se sube con la app abierta |
| Obtener PLUS | Clave de licencia, o importación por QR desde RcloneView Desktop | Compra en la app, clave de licencia o importación por QR |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| «Media backup is a PLUS feature» | No hay licencia PLUS en el teléfono | Usa **Register license** o importa el QR desde RcloneView Desktop |
| El inicio de sesión de OneDrive del trabajo pide aprobación del administrador | Tu organización bloquea apps no aprobadas; la app inicia sesión con el client ID compartido de rclone | Pide a tu administrador que la apruebe (Path A en [«Need admin approval» al conectar OneDrive for Business](https://rcloneview.com/support/blog/need-admin-approval-onedrive-business-rclone-fix-rcloneview)) |
| Los elementos fallan tras semanas funcionando | La sesión de OneDrive caducó | Usa «Re-authenticate» en la nube y luego **Retry** |
| La subida se detiene con la pantalla apagada | La gestión de batería pausó la app | Pon el uso de batería en **Unrestricted** |
| Se ofrecen menos elementos para eliminar de lo esperado | No coincidían con su copia en la nube o se editaron | Lee los motivos de exclusión; ejecuta **Run check now** y vuelve a comprobar |

## Preguntas frecuentes

**¿Eliminar fotos del teléfono las borra de OneDrive?** No. Free up space solo actúa en el teléfono, y Media Backup nunca borra archivos de la nube.

**Eliminé una foto que quería en el teléfono. ¿Puedo recuperarla?** Sí, durante 30 días desde la papelera del sistema o la **Trash** de la app. Después, descárgala de OneDrive en el explorador de archivos de la app.

**¿Tengo que montar un servidor, como con una app de fotos autoalojada?** No. La app se conecta directamente a OneDrive; un servidor doméstico es opcional, no obligatorio.

## Qué es gratis y qué necesita PLUS

- Añadir OneDrive, importación por QR desde el escritorio, explorar y descargar: gratis.
- Media Backup y Check backup integrity: PLUS.
- Free up space: PLUS (Android 11+).

iPhone: compra PLUS dentro de la app. Android: actívalo con una clave de licencia o con la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con el carrete a salvo en OneDrive, descubre qué más hace la app con esa nube en [RcloneView Mobile: copia, reproduce y sincroniza tu teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud). ¿Ya usas RcloneView Desktop? Importa todos sus remotos con un solo QR, y una licencia PLUS sirve para las dos apps.

**Consigue RcloneView Mobile** («RcloneView: Photo Backup»): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

---

**Guías relacionadas:**

- [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: copia, reproduce y sincroniza tu teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [¿Almacenamiento de Google lleno? Mantén copia de las fotos nuevas del teléfono en otra nube — OneDrive, Dropbox o pCloud](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [Copia 3-2-1 en casa: un NAS más una nube, configurado desde el escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
