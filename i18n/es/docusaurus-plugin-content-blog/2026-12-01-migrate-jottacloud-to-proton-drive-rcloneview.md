---
slug: migrate-jottacloud-to-proton-drive-rcloneview
title: "Migra de Jottacloud a Proton Drive — Transfiere archivos con RcloneView"
authors:
  - jay
description: "Migra de Jottacloud a Proton Drive con RcloneView: conecta ambos remotos, previsualiza con Dry Run, copia de nube a nube y verifica cada carpeta con Folder Compare."
keywords:
  - migrar Jottacloud a Proton Drive
  - transferencia de Jottacloud a Proton Drive
  - migración Jottacloud Proton Drive
  - RcloneView Proton Drive
  - RcloneView Jottacloud
  - migración de nube a nube
  - mover archivos desde Jottacloud
  - migración de almacenamiento en la nube privado
  - rclone GUI Proton Drive
tags:
  - RcloneView
  - jottacloud
  - proton-drive
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Migra de Jottacloud a Proton Drive — Transfiere archivos con RcloneView

> Mueve un archivo de Jottacloud a Proton Drive de nube a nube, con una vista previa antes de copiar nada y una comprobación carpeta por carpeta después.

Muchos usuarios de Jottacloud que deciden consolidarse en Proton Drive acaban descargándolo todo a un portátil y volviéndolo a subir, un proceso lento que se interrumpe al primer fallo de red. RcloneView conecta Jottacloud y Proton Drive uno junto al otro y ejecuta la transferencia directamente entre ellos, para que puedas planificar, previsualizar y verificar la mudanza desde una sola ventana. RcloneView monta Y sincroniza más de 90 proveedores desde una sola ventana, en Windows, macOS y Linux.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Conecta Jottacloud y Proton Drive como remotos

Abre la pestaña **Remote** y haz clic en **New Remote** para añadir primero Jottacloud, siguiendo las indicaciones para tu cuenta. Después añade Proton Drive: usa tu correo y contraseña de Proton, con un código 2FA opcional si tu cuenta tiene activada la autenticación en dos pasos. La compatibilidad con Proton Drive requiere rclone v1.69 o posterior; el rclone embebido que incluye RcloneView cumple este requisito, y puedes comprobar la versión en la barra inferior.

> **Precaución sobre Proton Drive:** El backend de rclone para Proton Drive es experimental. Puede dejar de funcionar o cambiar cuando Proton actualice su servicio, así que conserva una copia aparte de tus archivos importantes y comprueba los resultados (por ejemplo, con Compare) antes de confiar en una transferencia.

<img src="/support/images/en/blog/new-remote.png" alt="Adding Jottacloud and Proton Drive remotes in RcloneView" class="img-large img-center" />

Una vez guardados ambos remotos, ábrelos en dos paneles del Explorer. Usa **Get Size** en tus carpetas de nivel superior de Jottacloud para ver cuántos datos vas a mover, y crea en Proton Drive una carpeta de destino como `Jottacloud-Import` para que el contenido migrado quede separado de lo que ya hay.

## Previsualiza la mudanza con Dry Run

Haz clic en **Sync** en la pestaña Home. En Step 1, elige una carpeta de Jottacloud como origen y la carpeta de Proton Drive como destino, y dale al trabajo un nombre claro como `jotta-to-proton-photos`. Mantén la dirección unidireccional ("Modifying destination only") para que Jottacloud quede intacto como copia de respaldo.

Antes de ejecutarlo de verdad, usa **Dry Run**. Muestra los archivos que se copiarían y los que se eliminarían en el destino, sin cambiar nada. En un archivo familiar con 300 GB de fotos y documentos escaneados, aquí es donde detectas una carpeta inesperada o un filtro que excluye demasiado.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Cloud-to-cloud transfer from Jottacloud to Proton Drive in RcloneView" class="img-large img-center" />

## Ajusta y ejecuta la transferencia

En Step 2 (Advanced Settings), considera reducir el número de transferencias de archivos y de equality checkers si ves errores o ralentizaciones; RcloneView sugiere 4 o menos equality checkers para backends lentos. Deja **Retry the entire operation if it fails this many times** en su valor predeterminado de 3 para que un error temporal no termine el trabajo. Step 3 te permite omitir archivos innecesarios como los `.tmp` o limitar archivos por tamaño.

Ejecuta el trabajo y sigue el progreso en la pestaña **Transferring**. Las bibliotecas grandes son más fáciles de gestionar si se dividen en varios trabajos, uno por carpeta de nivel superior, para que cada uno termine y pueda comprobarse por separado.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Monitoring Jottacloud to Proton Drive transfer progress in RcloneView" class="img-large img-center" />

## Verifica con Folder Compare y Job History

Después de cada trabajo, abre **Compare** con la carpeta de Jottacloud a la izquierda y la de Proton Drive a la derecha. Filtra por archivos solo a la izquierda y archivos diferentes para encontrar lo que no llegó, y usa **Copy right** para rellenar los huecos. **Job History** registra el estado, el tamaño y el número de archivos de cada ejecución, lo que te da un registro de la migración.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparing Jottacloud and Proton Drive folders after migration in RcloneView" class="img-large img-center" />

## Primeros pasos

1. **Descarga RcloneView** desde [rcloneview.com](https://rcloneview.com/src/download.html).
2. Añade Jottacloud y Proton Drive como remotos mediante **New Remote**.
3. Crea un trabajo de Sync unidireccional por cada carpeta de nivel superior y previsualízalo con **Dry Run**.
4. Ejecuta los trabajos y luego confirma los resultados con **Folder Compare** y **Job History**.

Haz la mudanza carpeta por carpeta y mantén Jottacloud intacto hasta que todas las comparaciones salgan limpias.

---

**Guías relacionadas:**

- [Gestiona archivos de Proton Drive y la sincronización en la nube con RcloneView](https://rcloneview.com/support/blog/manage-proton-drive-cloud-sync-rcloneview)
- [Migra de pCloud a Proton Drive — Transfiere archivos con RcloneView](https://rcloneview.com/support/blog/migrate-pcloud-to-proton-drive-rcloneview)
- [Soluciona errores de sincronización de Jottacloud — Diagnostica y resuelve con RcloneView](https://rcloneview.com/support/blog/fix-jottacloud-sync-errors-rcloneview)

<CloudSupportGrid />
