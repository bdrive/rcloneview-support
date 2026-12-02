---
slug: create-google-drive-client-id-for-rclone-step-by-step-rcloneview
title: "Crea tu propio ID de cliente de Google Drive para rclone — paso a paso (2026)"
authors:
  - tayson
description: "Crea paso a paso tu propio ID de cliente de Google Drive para rclone y pégalo en New Remote o Edit Remote de RcloneView para evitar listados lentos y errores 403."
keywords:
  - crear tu propio ID de cliente de Google Drive para rclone
  - ID de cliente de Google Drive en rclone
  - rclone client_id client_secret
  - cliente OAuth de Google Drive rclone
  - rclone Google Drive 403
  - ID de cliente compartido de rclone lento
  - credenciales de la API de Google Drive rclone
  - configurar Google Drive en RcloneView
  - rclone GUI Google Drive
tags:
  - RcloneView
  - google-drive
  - rclone
  - guide
  - troubleshooting
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Crea tu propio ID de cliente de Google Drive para rclone — paso a paso (2026)

> Un ID de cliente OAuth personal le da a tu remoto de Google Drive su propia cuota de API en lugar de compartirla con todos los demás usuarios de rclone.

Si ya usas rclone desde la línea de comandos, probablemente hayas visto listados de Google Drive que avanzan a paso de tortuga o fallan con errores 403. La causa habitual es el ID de cliente compartido de rclone, cuya cuota de API comparten todos los usuarios que no han configurado uno propio. RcloneView usa el mismo motor rclone y el mismo `rclone.conf`, así que la solución es idéntica: crea tu propio ID de cliente una vez y luego introdúcelo en el remoto. RcloneView monta Y sincroniza más de 90 proveedores desde una sola ventana, en Windows, macOS y Linux, y te avisa cuando un remoto de Drive sigue usando el ID compartido.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Por qué RcloneView avisa de un client_id vacío

En las versiones actuales de RcloneView (1.7 o posterior; actualiza si no ves el aviso), cuando el campo `client_id` de un remoto de Google Drive está vacío, **New Remote** y **Edit Remote** muestran un aviso: el ID de cliente compartido de rclone puede ser lento o devolver 403. Junto a él está el enlace **How to create your own client ID**, que abre la guía oficial de rclone en `rclone.org/drive/#making-your-own-client-id`. RcloneView no incluye un ID de cliente verificado propio: las credenciales que creas pertenecen a tu cuenta de Google.

El aviso también aparece en los montajes de Google Drive creados con el tipo **Media streaming**, donde los listados lentos se notan primero como una reproducción entrecortada.

<img src="/support/images/en/blog/new-remote.png" alt="Cuadro de diálogo New Remote de RcloneView para añadir un remoto de Google Drive" class="img-large img-center" />

## Paso a paso en Google Cloud Console

La guía de rclone es la referencia autorizada; el esquema es el siguiente:

1. Inicia sesión en Google Cloud Console y crea un proyecto nuevo (o elige uno existente).
2. Habilita la **Google Drive API** para ese proyecto.
3. Configura la pantalla de consentimiento de OAuth, añade tu propia cuenta de Google como usuario y añade los ámbitos de Drive que necesita rclone.
4. Crea un **OAuth client ID** de tipo **Desktop app**.
5. Copia el **client ID** y el **client secret**.

Google cambia estas pantallas con frecuencia, así que sigue la redacción actual de la guía de rclone en lugar de una captura antigua.

## Pega las credenciales en RcloneView

Abre **Remote Manager**, elige tu remoto de Google Drive y haz clic en **Edit**, o crea uno nuevo con **New Remote**. Introduce los valores en `client_id` y `client_secret`, guarda y vuelve a autenticarte en la ventana del navegador. El aviso desaparece en cuanto `client_id` está relleno.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Google Drive y otra nube abiertos lado a lado en los paneles del explorador de RcloneView" class="img-large img-center" />

¿No sabes qué archivo de configuración edita RcloneView? **Where are my remotes saved?** en Remote Manager muestra gratis la ruta de `rclone.conf`. Para traer remotos desde una máquina con CLI, **Import remotes from a file** (PLUS — incluido en la prueba gratuita de 14 días; Remote Import & Export también tiene su propia prueba de 7 días) compara cada remoto y te permite elegir entre Keep mine, Use imported o Keep both.

## Ejecuta grandes trabajos de Drive con seguridad

Un ID de cliente personal elimina el cuello de botella de la cuota compartida, pero el límite de subida de Google de ~750 GB al día sigue aplicándose. RcloneView detiene el trabajo con "Google Drive daily upload limit reached" en lugar de reintentar durante días; al volver a ejecutarlo más tarde, se omiten los archivos ya copiados. **Job Scheduling** (PLUS) puede volver a ejecutar la copia cada día hasta que termine, mientras que las ejecuciones manuales y **Dry Run** siguen siendo gratuitas.

<img src="/support/images/en/howto/rcloneview-advanced/create-job-schedule.png" alt="Paso de programación de trabajos de RcloneView para un trabajo de copia recurrente de Google Drive" class="img-large img-center" />

<img src="/support/images/en/howto/rcloneview-basic/mount-from-remote-explorer.png" alt="Montar una carpeta de Google Drive desde el explorador de remotos de RcloneView" class="img-large img-center" />

## Primeros pasos

1. **Descarga RcloneView** desde [rcloneview.com](https://rcloneview.com/src/download.html).
2. Crea un cliente OAuth de tipo Desktop app en Google Cloud Console siguiendo la guía de rclone.
3. Pega `client_id` y `client_secret` en New Remote o Edit Remote y vuelve a autenticarte.
4. Explora la unidad, ejecuta un Dry Run y luego inicia tu trabajo de copia o sincronización.

Una breve configuración en Google Cloud Console te da un remoto de Drive que responde con su propia cuota.

---

**Guías relacionadas:**

- [Soluciona los errores 403 y los límites de velocidad de Google Drive: guía práctica con RcloneView](https://rcloneview.com/support/blog/fix-google-drive-403-rate-limit-errors-rcloneview)
- [Cómo hacer una copia de seguridad, migrar y gestionar tu configuración de Rclone con RcloneView](https://rcloneview.com/support/blog/backup-migrate-rclone-config-rcloneview)
- [Montar Google Drive como unidad local en Windows y macOS con RcloneView](https://rcloneview.com/support/blog/mount-google-drive-local-drive-rcloneview)

<CloudSupportGrid />
