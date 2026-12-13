---
slug: free-up-iphone-storage-delete-only-verified-photos-rcloneview
title: "Libera espacio en el iPhone sin perder fotos: borra solo lo verificado en tu nube — con RcloneView Mobile"
authors:
  - steve
description: "Libera espacio en el iPhone sin perder fotos: RcloneView Mobile hace la copia de seguridad en OneDrive, Dropbox o S3 y luego elimina solo las fotos verificadas con su copia en la nube."
keywords:
  - liberar espacio en el iPhone sin perder fotos
  - borrar fotos del iPhone tras la copia de seguridad de forma segura
  - almacenamiento del iPhone lleno copia de seguridad de fotos OneDrive
  - copia de seguridad de fotos del iPhone en Dropbox y borrar
  - verificar la copia de seguridad de fotos antes de borrar en el iPhone
  - RcloneView Mobile Free up space iPhone
  - copia de seguridad de fotos del iPhone sin suscripción a iCloud
  - copia de seguridad de fotos familiares en tu propia nube
  - Eliminado recientemente 30 días copia de seguridad iPhone
tags:
  - RcloneView
  - mobile
  - ios
  - backup
  - onedrive
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Libera espacio en el iPhone sin perder fotos: borra solo lo verificado en tu nube — con RcloneView Mobile

:::tip[Respuesta rápida]

- Haz copia de seguridad del carrete con **Media Backup** (PLUS) en OneDrive, Dropbox o un bucket de S3 y luego ejecuta **Delete backed-up photos from phone** (PLUS): elimina solo los elementos que coinciden con su copia en la nube y los envía a «Eliminado recientemente» durante 30 días.
- Seis pasos en el iPhone, sin ordenador. Comprueba primero si Fotos en iCloud está activado: si lo está, borrar en el iPhone también borra en iCloud.
- Ambas funciones necesitan PLUS: cómpralo en la app o tráelo desde RcloneView Desktop. Consíguelo: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

El iPhone dice «Almacenamiento casi lleno», y casi todo son cinco años de los niños: cumpleaños, primeros pasos, funciones del colegio en 4K. Te gustaría tener esas fotos en una nube que ya pagas, como OneDrive de un plan familiar de Microsoft 365 o un Dropbox que usas para trabajar, y luego quitarlas del teléfono, sin ninguna posibilidad de que una foto borrada resulte no haberse subido nunca.

<!-- truncate -->

## Antes de empezar

- Un iPhone con iOS 15.0 o posterior, y un cargador. La primera copia de seguridad sube toda la fototeca.
- Una nube con espacio para las fotos. RcloneView Mobile se conecta directamente a 68 nubes; esta guía usa OneDrive, Dropbox o un bucket de Amazon S3 como ejemplos. Google Photos no sirve como destino para esta tarea, porque Free up space (PLUS) no se ofrece para destinos de Google Photos.
- Una licencia PLUS. No hay prueba dentro de la app.
- **Tu ajuste de Fotos en iCloud.** Apple indica que, con Fotos en iCloud activado, una foto borrada en un dispositivo se borra en todos los dispositivos con sesión iniciada en la misma Cuenta de Apple, a diciembre de 2026 ([Soporte de Apple](https://support.apple.com/en-us/108922)). No pasa nada si tu otra nube es ahora el hogar de estas fotos. Si quieres conservar las copias de iCloud, no elimines nada hasta decidirlo.

## Configuración

### Paso 1 — Consigue PLUS en el iPhone

1. Instala **RcloneView: Photo Backup** desde el App Store.
2. Elige una forma de activar PLUS: compra **Plus Yearly** o **Plus Lifetime** como compra dentro de la app, registra una clave de licencia que ya tengas, o trae la licencia con una importación por QR desde RcloneView Desktop (paso 2).

Ahora deberías ver tu licencia, no «Using RcloneView for free», en la zona de cuenta de **Settings**. ¿Compraste PLUS antes en otro iPhone? Usa **Restore Purchases**.

### Paso 2 — Conecta la nube familiar

1. En la pestaña **Home**, añade una nube con **Add manually**: busca OneDrive o Dropbox e inicia sesión en la página que se abre dentro de la app. Para un bucket de S3, rellena la clave de acceso, la clave secreta y la región.
2. O, si la nube ya está configurada en un ordenador con RcloneView Desktop, haz clic allí en **Send to Mobile**, luego toca **Import from Desktop** → **Start QR Scan** en el iPhone e introduce el PIN de 6 dígitos. El QR es válido durante 60 segundos.

Ahora deberías ver la nube en «My clouds». Tócala una vez para asegurarte de que las carpetas se abren.

### Paso 3 — Inicia Media Backup

1. Abre la pestaña **Media Backup** (PLUS) y permite el acceso a las fotos. Si eliges acceso limitado, la app te avisa con «Only the photos you selected will be backed up»; toca **Change selection** para ampliarlo.
2. En «Where do we back up?», elige la nube y una carpeta, p. ej. `Family/iPhone-Mum`.
3. Mantén la estructura de carpetas predeterminada, **Year / Month folders**.
4. En «Backup rules», **Only on Wi-Fi** está activado y **Minimum battery** es 30 % por defecto. Se incluyen fotos y vídeos; las capturas de pantalla quedan fuera salvo que las actives.
5. Toca **Start backup**.

Ahora deberías ver «Looking through your media» y después el número de elementos subiendo. Las fotos HEIC se suben como HEIC, sin convertir. De una Live Photo solo se guarda la imagen fija.

En el iPhone, iOS decide cuándo puede trabajar la app en segundo plano, así que la mayor parte de la subida ocurre con la app abierta. Para la primera ejecución, déjala abierta toda la noche, en el cargador y con Wi-Fi.

### Paso 4 — Confirma que cada elemento llegó a la nube

1. En la pestaña **Media Backup**, desplázate hasta los ajustes de copia de seguridad.
2. Toca **Run check now** debajo de la comprobación de integridad. Compara las fotos del iPhone con las copias en la nube y sube lo que falte.
3. Activa **Monthly auto check** para que la comparación se repita sola.

<img src="/support/images/en/captures/ios/backup-settings-ios-dark-02.png" alt="Ajustes de copia de seguridad de RcloneView Mobile en el iPhone: Folder structure en Year / Month, interruptor Monthly auto check, Run check now, Delete backed-up photos from phone y Disable backup" class="img-phone img-center" />

Ahora deberías ver «All items verified (\{count\})». Si pone «Missing files detected», deja que termine de subir y vuelve a ejecutar la comprobación.

## Libera el espacio

### Paso 5 — Ejecuta la comprobación antes de borrar

1. En la misma lista de ajustes, toca **Delete backed-up photos from phone**.
2. Lee la pantalla de inicio: indica cuántos elementos con copia se comprobarán, que cada uno se compara con su copia en la nube y que la nube no se toca.
3. Toca **Start check**.

<img src="/support/images/en/captures/ios/free-up-space-intro-ios-dark-01.png" alt="Pantalla de inicio de Delete backed-up photos from phone en RcloneView Mobile: 48 elementos con copia se comprobarán con sus copias en la nube, la nube queda intacta, los elementos eliminados se pueden restaurar durante 30 días, y un botón Start check" class="img-phone img-center" />

Internamente, cada elemento se vuelve a comprobar con la nube por el hash de la nube, el tamaño y la suma de verificación registrada al subirlo. Solo se ofrecen las coincidencias exactas.

### Paso 6 — Revisa y luego elimina

1. Mira el resumen: el número de elementos y el espacio que ocupan, agrupados por mes.
2. Revisa los elementos que quedaron fuera y por qué. «Original is only in iCloud» significa que el original completo no está en el iPhone, así que la app no lo ofrece para eliminar. «Edited — the original wasn't backed up» mantiene tus fotos editadas en el teléfono. Las Live Photos quedan fuera por defecto; incluirlas elimina la parte en movimiento.
3. Toca `Remove {count} ({size})`.

<img src="/support/images/en/captures/ios/free-up-space-review-ios-dark-01.png" alt="Resultado de la comprobación en RcloneView Mobile: 48 elementos que se pueden eliminar, unos 136 MB, fotos agrupadas por mes y todas seleccionadas, con un botón Remove 48 (136 MB)" class="img-phone img-center" />

## Comprueba que funcionó

1. Vuelve a mirar el espacio libre del iPhone en la app Ajustes de iOS.
2. Abre el álbum **Eliminado recientemente** de la app Fotos: los elementos eliminados esperan allí 30 días.
3. En RcloneView Mobile, abre la nube en la pestaña **Home** y entra en la carpeta de este mes. Las copias están todas; Free up space nunca borra archivos de la nube.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Free up space | Disponible | Android 11 o posterior |
| Adónde van los elementos eliminados | «Eliminado recientemente» de Fotos, 30 días | Papelera del sistema más la **Trash** propia de la app, 30 días |
| Copia de seguridad en segundo plano | Cuando iOS lo permite; sobre todo con la app abierta | Sigue funcionando como servicio en primer plano |
| Obtener PLUS | Compra dentro de la app, una clave de licencia o importación por QR desde Desktop | Una clave de licencia o importación por QR desde RcloneView Desktop |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| «Media backup is a PLUS feature» | No hay PLUS en este iPhone | Cómpralo en la app, usa **Restore Purchases** o impórtalo desde Desktop |
| La copia apenas avanza durante la noche | La app estaba cerrada; iOS solo la ejecuta de vez en cuando en segundo plano | Déjala abierta en el cargador y con Wi-Fi |
| «Backup hasn't progressed for a day» | La copia espera Wi-Fi o batería, o algunos elementos siguen fallando | Revisa las reglas de copia, lee el motivo del fallo y toca **Retry** |
| Muchas fotos aparecen como «Original is only in iCloud» | Los originales están en iCloud, no en el iPhone | Nada que arreglar: no se eliminan, así que no se pierde nada |
| Se ofrecen menos elementos de los esperados | Algunos aún no coinciden con su copia en la nube | **Run check now** y luego **Start check** de nuevo |

## Preguntas frecuentes

**¿Esto borrará las fotos de mi nube?** No. La copia de seguridad solo copia, y las copias en la nube nunca se tocan al liberar espacio.

**El iPhone de mi pareja comparte la misma cuenta de iCloud. ¿Qué pasa?** Con Fotos en iCloud activado, las fotos eliminadas desaparecen de todos los dispositivos de esa Cuenta de Apple, así que poneos de acuerdo antes.

**¿Puedo elegir solo ciertos álbumes?** No hay selección por álbum. Con acceso limitado a las fotos, solo se guardan las fotos que seleccionaste.

## Qué es gratis y qué necesita PLUS

- Añadir OneDrive, Dropbox o S3, importación por QR desde Desktop, explorar y descargar: gratis
- Media Backup con la comprobación de integridad: PLUS
- Delete backed-up photos from phone (Free up space): PLUS

En el iPhone, PLUS es una compra dentro de la app; en Android se activa con una clave de licencia o con importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Protege también la copia en la nube: [Copia de seguridad 3-2-1 en casa](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview) muestra cómo poner una segunda copia en un NAS desde tu ordenador. Si también usas RcloneView Desktop, importa todos sus remotos con un QR, y una sola licencia PLUS cubre ambas apps.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Soporte de Apple — borrar fotos con Fotos en iCloud activado](https://support.apple.com/en-us/108922)

---

**Guías relacionadas:**

- [Auto Login (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- [RcloneView Mobile: copia de seguridad, streaming y sincronización del teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)
- [¿Almacenamiento de Google lleno? Mantén las nuevas fotos del teléfono respaldadas en otra nube](https://rcloneview.com/support/blog/stop-paying-for-google-one-back-up-phone-photos-elsewhere-rcloneview)
- [Copia de seguridad 3-2-1 en casa: un NAS más una nube, configurado desde tu escritorio](https://rcloneview.com/support/blog/3-2-1-backup-at-home-nas-plus-one-cloud-rcloneview)

<CloudSupportGrid />
