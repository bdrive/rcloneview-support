---
slug: two-personal-onedrive-accounts-on-one-phone-rcloneview
title: "Abre dos cuentas personales de OneDrive en un teléfono sin cerrar sesión — con RcloneView Mobile"
authors:
  - casey
description: "Abre dos cuentas personales de OneDrive en un teléfono sin cerrar sesión: añade cada una como su propia nube en RcloneView Mobile, gratis en iPhone y Android."
keywords:
  - "Abre dos cuentas personales de OneDrive en un teléfono sin cerrar sesión"
  - "dos cuentas personales de OneDrive en un teléfono"
  - "segunda cuenta personal de OneDrive Android"
  - "varias cuentas de OneDrive iPhone"
  - "app OneDrive solo una cuenta personal"
  - "cambiar de cuenta de OneDrive sin cerrar sesión"
  - "dos cuentas de Microsoft en un teléfono"
  - "dos cuentas de Google Drive en una app"
  - "RcloneView Mobile OneDrive"
tags:
  - RcloneView
  - mobile
  - onedrive
  - multi-cloud
  - guide
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Abre dos cuentas personales de OneDrive en un teléfono sin cerrar sesión — con RcloneView Mobile

:::tip[Respuesta rápida]

- La app de OneDrive acepta una sola cuenta personal a la vez. En RcloneView Mobile, añade cada cuenta de Microsoft como su propia nube y ambas se quedan en la pestaña **Home**, con la sesión iniciada.
- Cuatro pasos. Ten a mano las dos direcciones de correo y contraseñas, además del teléfono o la app que usas para los códigos de seguridad de Microsoft.
- Añadir ambas cuentas, explorar, subir y descargar es Free. Copiar directamente de una cuenta a la otra es una tarea de Sync (PLUS).
- Consigue la app: [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

:::

Un OneDrive guarda las fotos familiares en una antigua dirección de Hotmail. El otro vino con la cuenta de Outlook.com que usas hoy. Cada vez que necesitas un archivo del "otro", cierras sesión, inicias sesión, esperas un código de seguridad y luego lo repites todo para volver.

<!-- truncate -->

## Por qué la app de OneDrive te obliga a cerrar sesión

Es un límite de la app, no un fallo de tus cuentas. A fecha de diciembre de 2026, las páginas de Microsoft para [Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) y [iPhone](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios) dicen que puedes añadir "solo una cuenta personal" a la app de OneDrive. Para abrir otra cuenta personal, cierras la sesión de la actual.

Si tus dos cuentas son una personal y una profesional o educativa, no necesitas esta guía. La app de OneDrive puede tener ambas y cambiar entre ellas.

RcloneView Mobile no altera la app de OneDrive ni tus cuentas. Se conecta directamente a OneDrive y guarda cada inicio de sesión como una nube independiente, así que dos cuentas personales son dos entradas en una lista. También puedes mantener instalada la app de OneDrive.

## Antes de empezar

- Un iPhone con iOS 15.0 o posterior, o un teléfono Android con Android 7.0 o posterior.
- La dirección de correo y la contraseña de ambas cuentas de Microsoft.
- Una forma de distinguir las cuentas, como una carpeta que exista solo en una de ellas.

## Configúralo

### Paso 1 — Instala la app

1. Instala **RcloneView: Photo Backup** desde Google Play o el App Store. Es el nombre de RcloneView Mobile en las tiendas.
2. Ábrela y toca **Add manually**. No hay que crear ninguna cuenta de RcloneView.

Ahora deberías ver el selector **Add a cloud**.

### Paso 2 — Añade la primera cuenta de OneDrive

1. Escribe `OneDrive` en el cuadro de búsqueda, o desliza por "Frequently used".
2. Toca OneDrive. Ponle un nombre que identifique la cuenta, por ejemplo `OneDrive Family`.
3. Continúa a la página de inicio de sesión de Microsoft, que se abre en un navegador dentro de la app. Inicia sesión con la primera cuenta y acepta los permisos.

<img src="/support/images/en/captures/ios/add-cloud-picker-ios-dark-01.png" alt="Selector Add a cloud de RcloneView Mobile con un cuadro de búsqueda, Import from Desktop, tarjetas Frequently used de Google Drive, Amazon S3, WebDAV y SFTP, y una lista Object Storage" class="img-phone img-center" />

Ahora deberías ver `OneDrive Family` bajo "My clouds" en la pestaña **Home**.

### Paso 3 — Añade la segunda cuenta

1. En **Home**, toca el botón **+** para abrir **Add a cloud** de nuevo.
2. Elige OneDrive otra vez y ponle un nombre distinto, por ejemplo `OneDrive Personal`.
3. Antes de aceptar nada en la página de inicio de sesión, mira qué cuenta muestra. Si te ofrece la primera, elige usar otra cuenta e introduce la segunda dirección de correo.

Ahora deberías ver dos entradas de OneDrive bajo "My clouds". Añadir la segunda no cerró la sesión de la primera.

### Paso 4 — Abre las dos

1. Toca `OneDrive Family` y busca la carpeta que solo existe allí.
2. Vuelve a **Home**, toca `OneDrive Personal` y comprueba que están sus propias carpetas.

<img src="/support/images/en/captures/ios/home-cloud-list-ios-dark-01.png" alt="Pestaña Home de RcloneView Mobile con My device arriba y cuatro entradas de demostración bajo My clouds: Home NAS WebDAV, SFTP Server, S3 Archive y Encrypted NAS, y un botón de más" class="img-phone img-center" />

La captura muestra nubes de demostración. La tuya lista los dos nombres de OneDrive en el mismo lugar, y cambiar de cuenta es tocar el otro nombre.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

## Comprueba que ha funcionado

1. Cierra la app por completo y ábrela de nuevo. Ambas entradas deberían abrirse sin contraseña.
2. Sube un archivo de prueba pequeño a una cuenta: abre una carpeta, toca el botón de subida y elige **Photos & videos**, **Take photo** o **Files**.
3. Abre la pestaña **Transfers**. El archivo debería aparecer bajo "Recently completed".
4. Comprueba que el archivo está en esa cuenta y no en la otra.

## Pasa un archivo de una cuenta a la otra

**Move** y **Copy** en el explorador de archivos funcionan dentro de una sola nube. Tus dos cuentas cuentan como dos nubes, así que elige una de estas opciones:

- **Unos pocos archivos, Free:** abre el menú "⋯" del archivo en la primera cuenta y toca **Download**. Luego abre la segunda cuenta, toca el botón de subida, elige **Files** y selecciona el archivo que acabas de guardar. Pasa por tu teléfono, así que necesita espacio y consume datos dos veces.
- **Carpetas enteras, con una tarea de Sync (PLUS):** en la pestaña **Sync**, crea un **New Sync job** con un OneDrive como origen y el otro como destino. Elige **Backup**, que nunca elimina en el destino, y usa **Preview changes** antes de ejecutarlo. No hace falta guardar antes los archivos en el teléfono.

## iPhone y Android

| | iPhone | Android |
|---|---|---|
| Dónde guarda **Download** | App Archivos > RcloneView | Download/RcloneView |
| "My device" en la app | Solo la carpeta propia de la app | Todo el almacenamiento compartido, tras conceder "All files access" |
| Dónde se guardan los inicios de sesión | iOS Keychain | Android Keystore |
| Obtener PLUS | Compra dentro de la app | Una clave de licencia, o importación por QR desde RcloneView Desktop |

## Cuando falla

| Síntoma | Causa | Solución |
|---|---|---|
| Ambas entradas muestran los mismos archivos | La página de inicio de sesión reutilizó la primera cuenta | En **Home**, abre el menú "⋯", usa **Delete** en la segunda entrada y repite el Paso 3. Esto quita la conexión; los archivos de la nube se quedan como están |
| Aparece "Re-authenticate" en una cuenta | Ese inicio de sesión caducó | Tócalo e inicia sesión con la misma cuenta. La otra no se ve afectada |
| No encuentras un archivo por su nombre | La app no tiene búsqueda dentro de una nube | Abre la carpeta y ordena por **Name** o **Date** |
| "Sync is a PLUS feature" | Abriste la pestaña **Sync** con Free | Para unos pocos archivos, usa **Download** y luego súbelos |

## FAQ

**¿Puedo añadir una tercera cuenta?** Sí. Repite el Paso 3 con otro nombre.

**¿Funciona con dos cuentas de Google Drive o Dropbox?** Sí. Elige Google Drive o Dropbox en **Add a cloud**, una vez por cuenta. La app admite 68 nubes, y servicios distintos conviven en la misma lista.

**¿Mis archivos pasan por vuestros servidores?** No. La app habla directamente con OneDrive, sin ningún servidor intermedio.

## Qué es gratis y qué necesita PLUS

- Añadir ambas cuentas de OneDrive y abrirlas una junto a otra en la lista: Free.
- Subir, **Download**, renombrar, eliminar, y mover o copiar dentro de una cuenta: Free.
- La pestaña **Transfers**: Free.
- Tareas de Sync entre las dos cuentas: PLUS.

iPhone: compra PLUS dentro de la app. Android: actívalo con una clave de licencia, o con la importación por QR desde RcloneView Desktop. Consulta los [precios](https://rcloneview.com/src/pricing.html).

## Siguiente paso

Con las dos cuentas en el teléfono, haz lo mismo en tu ordenador: [abre un segundo OneDrive personal en un PC](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview). Si ambas ya están en RcloneView Desktop, puedes importar todos tus remotos al teléfono con un solo QR en lugar de iniciar sesión otra vez, y una licencia PLUS cubre las dos apps.

**Consigue RcloneView Mobile** ("RcloneView: Photo Backup"): [Google Play](https://play.google.com/store/apps/details?id=com.bdrive.rcloneviewmobile) · [App Store](https://apps.apple.com/app/id6773249753)

**Fuentes:** [Soporte de Microsoft: usar OneDrive en Android](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android) · [Soporte de Microsoft: usar OneDrive en iOS](https://support.microsoft.com/en-us/onedrive/use-onedrive-on-ios)

---

**Guías relacionadas:**

- [Inicio de sesión automático (OneDrive, Box ...)](https://rcloneview.com/support/howto/remote-storage-connection-settings/add-oath-online-login)
- ["You are already syncing a personal OneDrive on this computer" — abre un segundo OneDrive personal de todos modos](https://rcloneview.com/support/blog/you-are-already-syncing-a-personal-onedrive-on-this-computer-two-accounts-rcloneview)
- [Sube fotos y archivos desde tu teléfono a un NAS o a un bucket S3 (gratis)](https://rcloneview.com/support/blog/upload-phone-files-to-nas-or-s3-manually-free-rcloneview)
- [RcloneView Mobile: haz copias de seguridad, transmite y sincroniza tu teléfono con tu propia nube](https://rcloneview.com/support/blog/rcloneview-mobile-back-up-stream-sync-phone-own-cloud)

<CloudSupportGrid />
