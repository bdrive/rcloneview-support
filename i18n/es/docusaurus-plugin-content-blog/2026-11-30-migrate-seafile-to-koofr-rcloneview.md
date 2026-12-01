---
slug: migrate-seafile-to-koofr-rcloneview
title: "Migrar de Seafile a Koofr — Transfiere archivos con RcloneView"
authors:
  - robin
description: "Mueve bibliotecas de un servidor Seafile a Koofr con RcloneView. Conecta ambos remotos, previsualiza con Dry Run, copia de nube a nube y verifica con Folder Compare."
keywords:
  - migrar seafile a koofr
  - transferencia de seafile a koofr
  - mover archivos desde seafile
  - herramienta de migración de seafile
  - migración a koofr
  - migración de autoalojado a la nube
  - transferencia de nube a nube
  - rcloneview seafile
  - rcloneview koofr
  - rclone gui seafile
tags:
  - RcloneView
  - seafile
  - koofr
  - cloud-to-cloud
  - migration
---

import CloudSupportGrid from '@site/src/components/CloudSupportGrid';
import cloudIcons from '@site/src/contexts/cloudIcons';
import RvCta from '@site/src/components/RvCta';

# Migrar de Seafile a Koofr — Transfiere archivos con RcloneView

> Retira un servidor Seafile autoalojado copiando sus bibliotecas a Koofr con un trabajo que puedes previsualizar, supervisar y verificar desde una sola ventana.

Gestionar Seafile por tu cuenta te da control, pero también implica aplicar parches al servidor, vigilar los discos y probar las copias de seguridad. Muchos equipos pequeños llegan a un punto en el que un servicio alojado como Koofr tiene más sentido. Seafile no tiene una exportación integrada a otra nube, así que lo habitual es descargarlo todo en una estación de trabajo y volver a subirlo. RcloneView se conecta a ambos servicios a la vez y copia los archivos entre ellos mediante rclone, de modo que la migración se ejecuta como un único trabajo de nube a nube.

<RvCta imageSrc="/img/rcloneview-preview.png" downloadUrl="https://rcloneview.com/src/download.html" />

<!-- truncate -->

## Conecta Seafile y Koofr como remotos

Abre la pestaña Remote y haz clic en **New Remote**. Elige Seafile e introduce la dirección de tu servidor y las credenciales de tu cuenta. Después añade Koofr con los datos de tu cuenta de Koofr. RcloneView incluye un binario de rclone integrado, así que no necesitas instalar rclone por separado.

Abre dos paneles de Explorer uno al lado del otro, con Seafile a la izquierda y Koofr a la derecha. Cada biblioteca de Seafile aparece como una carpeta de nivel superior. Haz clic derecho en una biblioteca y elige **Get Size** para comparar su tamaño total con el espacio libre de tu cuenta de Koofr antes de empezar.

<img src="/support/images/en/blog/new-remote.png" alt="Añadir los remotos de Seafile y Koofr en RcloneView" class="img-large img-center" />

## Planifica el trabajo de copia y previsualízalo con Dry Run

Para una migración, usa un trabajo **Copy**. Añade archivos a Koofr y nunca elimina nada allí. Elige **Sync** solo si Koofr debe reflejar Seafile exactamente, incluidas las eliminaciones.

En Job Manager, establece una biblioteca de Seafile como origen y una carpeta de Koofr como destino. Activa **Create empty directories** si tu equipo usa una estructura de carpetas vacías como plantilla. En Step 3, los filtros evitan que el desorden llegue a la nueva cuenta. Una regla personalizada como `.git/` omite las carpetas de repositorios, y **Max file age** deja atrás los archivos antiguos.

Ejecuta un **Dry Run** antes de la transferencia real. Piensa en una consultoría de ingeniería con 400 GB repartidos en una docena de bibliotecas de Seafile. El Dry Run enumera cada archivo que el trabajo copiaría, para que el equipo pueda confirmar la estructura de carpetas antes de comprometer horas de transferencia.

<img src="/support/images/en/blog/cloud-to-cloud-transfer-default.png" alt="Copia de nube a nube de Seafile a Koofr en RcloneView" class="img-large img-center" />

## Ejecuta la transferencia y sigue el progreso

Inicia el trabajo y síguelo en la pestaña Transferring, que muestra el progreso, la velocidad y el número de archivos. Crea un trabajo por biblioteca. Si una ejecución encuentra un error, vuelves a ejecutar solo esa biblioteca y dejas las demás como están. Job History registra el estado, el tamaño total y el número de archivos de cada ejecución, lo que te da un registro de migración para compartir con el equipo.

<img src="/support/images/en/tutorials/wasabi-real-time-monitoring-transferring.png" alt="Supervisar una transferencia de Seafile a Koofr en RcloneView" class="img-large img-center" />

## Verifica con Folder Compare antes de apagar Seafile

Antes de dar de baja el servidor, abre **Compare** con la biblioteca de Seafile en un lado y la carpeta de Koofr en el otro. Filtra los archivos que solo están a la izquierda y los diferentes para encontrar lo que no llegó, y luego usa **Copy right** para cubrir los huecos. Si la gente siguió trabajando en Seafile durante el traslado, vuelve a ejecutar el trabajo Copy. Solo se transfieren los archivos nuevos o modificados.

<img src="/support/images/en/howto/rcloneview-basic/compare-display-select.png" alt="Comparar las carpetas de Seafile y Koofr después de la migración en RcloneView" class="img-large img-center" />

## Primeros pasos

1. **Descarga RcloneView** desde [rcloneview.com](https://rcloneview.com/src/download.html).
2. Añade tu servidor Seafile y tu cuenta de Koofr como remotos.
3. Crea un trabajo Copy por cada biblioteca de Seafile y revisa cada uno con Dry Run.
4. Ejecuta los trabajos y confirma los resultados con Folder Compare antes de apagar Seafile.

La copia, la comparación y la sincronización están incluidas en la licencia FREE, así que puedes ejecutar y verificar toda la migración antes de desconectar el servidor.

---

**Guías relacionadas:**

- [Gestiona el almacenamiento de Seafile — Sincroniza y haz copias de seguridad de archivos con RcloneView](https://rcloneview.com/support/blog/manage-seafile-cloud-sync-backup-rcloneview)
- [Gestiona el almacenamiento de Koofr — Sincroniza y haz copias de seguridad de archivos con RcloneView](https://rcloneview.com/support/blog/manage-koofr-cloud-sync-backup-rcloneview)
- [Migrar de Box a Koofr — Transfiere archivos con RcloneView](https://rcloneview.com/support/blog/migrate-box-to-koofr-rcloneview)

<CloudSupportGrid />
